"use strict";
window.App = window.App || {};

(() => {
const { checkCedula, checkPassword, checkRegistration, normalizeUsername, normalizeAnswer } = window.App;
const ITERATIONS = 100_000;
const MAX_ATTEMPTS = 5;
const LOCK_MS = 5 * 60 * 1000;

const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hashSecret(secret, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: ITERATIONS }, key, 256);
  return toHex(bits);
}

const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

class AuthService {
  constructor(users, now = () => Date.now()) {
    this.users = users;
    this.now = now;
  }

  async register(data) {
    checkRegistration(data);
    const username = normalizeUsername(data.username);
    this.ensureUnique(username, data.cedula);
    const salt = newSalt();
    const hash = await hashSecret(data.password, salt);
    const answerHash = await hashSecret(normalizeAnswer(data.answer), salt);
    this.ensureUnique(username, data.cedula);
    const displayName = data.username.trim();
    this.users.add({ username, displayName, cedula: data.cedula, fullName: data.fullName.trim(), question: data.question, salt, hash, answerHash });
    return displayName;
  }

  ensureUnique(username, cedula) {
    if (this.users.find(username)) throw new Error("Ese usuario ya existe.");
    if (this.users.findByCedula(cedula)) throw new Error("Esa cédula ya tiene una cuenta.");
  }

  async login(username, password) {
    const name = normalizeUsername(username);
    const user = this.users.find(name);
    if (!user || (await hashSecret(password, user.salt)) !== user.hash) {
      throw new Error("Usuario o contraseña incorrectos.");
    }
    return user.displayName ?? username.trim();
  }

  findAccount(cedula) {
    checkCedula(cedula);
    const user = this.users.findByCedula(cedula);
    if (!user) throw new Error("No hay una cuenta con esa cédula.");
    return user;
  }

  async verifyAnswer(cedula, answer) {
    const user = this.findAccount(cedula);
    if (user.lockedUntil > this.now()) throw new Error("Demasiados intentos. Espera 5 minutos.");
    if ((await hashSecret(normalizeAnswer(answer), user.salt)) === user.answerHash) {
      this.users.update({ ...user, attempts: 0, lockedUntil: 0 });
      return;
    }
    const attempts = (user.attempts ?? 0) + 1;
    const locked = attempts >= MAX_ATTEMPTS;
    this.users.update({ ...user, attempts: locked ? 0 : attempts, lockedUntil: locked ? this.now() + LOCK_MS : 0 });
    throw new Error("La respuesta no es correcta.");
  }

  async resetPassword({ cedula, answer, password, repeat }) {
    checkPassword(password);
    if (password !== repeat) throw new Error("Las contraseñas no coinciden.");
    await this.verifyAnswer(cedula, answer);
    const user = this.findAccount(cedula);
    const hash = await hashSecret(password, user.salt);
    this.users.update({ ...user, hash });
  }
}

Object.assign(window.App, { AuthService });
})();
