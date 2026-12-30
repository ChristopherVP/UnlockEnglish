"use strict";
window.App = window.App || {};

(() => {
const CONTRACTIONS = [
  [/\bi'm\b/g, "i am"], [/\b(you|we|they)'re\b/g, "$1 are"], [/\b(he|she|it|that)'s\b/g, "$1 is"],
  [/\bisn't\b/g, "is not"], [/\baren't\b/g, "are not"], [/\bdon't\b/g, "do not"], [/\bdoesn't\b/g, "does not"],
];

/** Ignora mayúsculas, puntuación, apóstrofos tipográficos y contracciones. */
function normalize(text) {
  const clean = text.toLowerCase().replace(/[’´`]/g, "'").replace(/[.,;:!?¡¿"]/g, "").replace(/\s+/g, " ").trim();
  return CONTRACTIONS.reduce((result, [pattern, full]) => result.replace(pattern, full), clean)
    .replace(/\b60\b/g, "sixty");
}

const matchesAny = (input, answers) => answers.some((answer) => normalize(answer) === normalize(input));

Object.assign(window.App, { normalize, matchesAny });
})();
