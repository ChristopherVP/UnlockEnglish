"use strict";
window.App = window.App || {};

(() => {
const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
const MIN_PASSWORD = 6;
const ITERATIONS = 100_000;

const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: ITERATIONS }, key, 256);
  return toHex(bits);
}

function validate(username, password) {
  const name = username.trim().toLowerCase();
  if (!USERNAME_PATTERN.test(name)) throw new Error("Usuario: 3 a 20 letras, números o guion bajo.");
  if (password.length < MIN_PASSWORD) throw new Error(`La contraseña necesita ${MIN_PASSWORD} caracteres o más.`);
  return name;
}

/** Login local básico: separa el progreso por usuario, no reemplaza la seguridad de un servidor. */
class AuthService {
  constructor(users) {
    this.users = users;
  }

  async register(username, password) {
    const name = validate(username, password);
    if (this.users.find(name)) throw new Error("Ese usuario ya existe.");
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
    this.users.add({ username: name, salt, hash: await hashPassword(password, salt) });
    return name;
  }

  async login(username, password) {
    const name = validate(username, password);
    const user = this.users.find(name);
    if (!user || (await hashPassword(password, user.salt)) !== user.hash) {
      throw new Error("Usuario o contraseña incorrectos.");
    }
    return name;
  }
}

Object.assign(window.App, { AuthService });
})();
