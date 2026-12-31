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
  "Instala una voz en inglés en tu dispositivo para escuchar el audio.": "Install an English voice on your device to play audio.",
  "Escribe o dicta un texto para traducir.": "Type or dictate a text to translate.",
  "El texto es demasiado largo.": "The text is too long.",
  "No se pudo conectar con el traductor. Revisa tu internet.": "Could not reach the translator. Check your internet.",
  "El traductor no está disponible por ahora. Inténtalo más tarde.": "The translator is unavailable. Try again later.",
  "Primero escribe o traduce un texto.": "Type or translate a text first.",
  "Permite el micrófono en tu navegador para poder escucharte.": "Allow microphone access so I can hear you.",
  "No se detecta ningún micrófono.": "No microphone detected.",
  "El reconocimiento de voz necesita internet.": "Speech recognition needs internet.",
  "No se pudo copiar el texto.": "Could not copy the text.",
  "Termina la corrección pendiente antes de avanzar.": "Finish the pending review before moving on.",
  "La cédula no es válida.": "The ID number is not valid.",
  "La contraseña necesita 8 caracteres o más, con letras y números.": "Password needs 8+ characters with letters and numbers.",
  "Escribe tus apellidos y nombres, solo letras.": "Enter your full name, letters only.",
  "Las contraseñas no coinciden.": "Passwords do not match.",
  "Elige una pregunta de seguridad.": "Choose a security question.",
  "Escribe la respuesta de seguridad.": "Enter the security answer.",
  "Esa cédula ya tiene una cuenta.": "That ID already has an account.",
  "No hay una cuenta con esa cédula.": "No account with that ID.",
  "Demasiados intentos. Espera 5 minutos.": "Too many attempts. Wait 5 minutes.",
  "La respuesta no es correcta.": "Wrong answer.",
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
