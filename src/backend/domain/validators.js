"use strict";
window.App = window.App || {};

(() => {
const MIN_PASSWORD = 8;

function isValidCedula(cedula) {
  if (!/^(0[1-9]|1\d|2[0-4])[0-5]\d{7}$/.test(cedula)) return false;
  const digits = [...cedula].map(Number);
  const sum = digits.slice(0, 9).reduce((total, digit, index) => {
    const product = digit * (index % 2 === 0 ? 2 : 1);
    return total + (product > 9 ? product - 9 : product);
  }, 0);
  return (10 - (sum % 10)) % 10 === digits[9];
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const normalizeUsername = (username) => username.trim().toLowerCase();
const normalizeAnswer = (answer) => answer.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/\s+/g, " ");

const checkCedula = (cedula) => assert(isValidCedula(cedula), "La cédula no es válida.");
const checkPassword = (password) => assert(
  password.length >= MIN_PASSWORD && /\p{L}/u.test(password) && /\d/.test(password),
  "La contraseña necesita 8 caracteres o más, con letras y números.");

function checkRegistration({ cedula, username, fullName, password, repeat, question, answer }) {
  checkCedula(cedula);
  assert(/^[a-z0-9_]{3,20}$/.test(normalizeUsername(username)), "Usuario: 3 a 20 letras, números o guion bajo.");
  assert(fullName.trim().length <= 50 && /^\p{L}+( \p{L}+)+$/u.test(fullName.trim().normalize("NFC")), "Escribe tus apellidos y nombres, solo letras.");
  checkPassword(password);
  assert(password === repeat, "Las contraseñas no coinciden.");
  assert(question, "Elige una pregunta de seguridad.");
  assert(normalizeAnswer(answer).length >= 2, "Escribe la respuesta de seguridad.");
}

Object.assign(window.App, { isValidCedula, checkCedula, checkPassword, checkRegistration, normalizeUsername, normalizeAnswer });
})();
