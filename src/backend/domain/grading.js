"use strict";
window.App = window.App || {};

(() => {
/** Convierte aciertos en una nota sobre 100. */
function toScore(results) {
  if (results.length === 0) return 0;
  return Math.round((results.filter(Boolean).length / results.length) * 100);
}

/** Porcentaje de palabras esperadas que se reconocieron al hablar. */
function spokenScore(expected, heard) {
  const heardWords = new Set(heard.split(" "));
  return toScore(expected.split(" ").map((word) => heardWords.has(word)));
}

Object.assign(window.App, { toScore, spokenScore });
})();
