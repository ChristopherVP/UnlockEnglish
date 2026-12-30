"use strict";
window.App = window.App || {};

(() => {
const KEY = "unlockenglish.lang";

/** Texto en ambos idiomas; el CSS muestra solo el activo, así no se pierden respuestas. */
function bi(es, en) {
  const both = [["es", es], ["en", en]].map(([lang, text]) =>
    Object.assign(document.createElement("span"), { className: `lang-${lang}`, textContent: text }));
  const wrapper = document.createElement("span");
  wrapper.append(...both);
  return wrapper;
}

const ERRORS_EN = {
  "Usuario: 3 a 20 letras, números o guion bajo.": "Username: 3 to 20 letters, numbers or underscore.",
  "La contraseña necesita 6 caracteres o más.": "Password needs 6 characters or more.",
  "Ese usuario ya existe.": "That user already exists.",
  "Usuario o contraseña incorrectos.": "Wrong username or password.",
  "Primero aprueba los temas anteriores.": "Pass the previous topics first.",
  "Tu navegador no permite audio. Usa Chrome o Edge.": "Your browser has no audio. Use Chrome or Edge.",
  "Tu navegador no reconoce voz. Usa Chrome o Edge.": "Your browser cannot recognize speech. Use Chrome or Edge.",
  "No escuché nada. Inténtalo otra vez.": "I heard nothing. Try again.",
};
const errorText = (message) => bi(message, ERRORS_EN[message] ?? message);

function initLanguageToggle(toggle) {
  const apply = (lang) => {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
    toggle.textContent = lang === "es" ? "🌐 English" : "🌐 Español";
  };
  let saved = "es";
  try {
    saved = localStorage.getItem(KEY) === "en" ? "en" : "es";
  } catch (error) {
    console.warn("No se pudo leer el idioma:", error);
  }
  apply(saved);
  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.lang === "es" ? "en" : "es";
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch (error) {
      console.warn("No se pudo guardar el idioma:", error);
    }
  });
}

Object.assign(window.App, { bi, errorText, initLanguageToggle });
})();
