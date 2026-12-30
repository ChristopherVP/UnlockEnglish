"use strict";
window.App = window.App || {};

(() => {
const CONTRACTIONS = [
  [/\bi'm\b/g, "i am"], [/\b(you|we|they)'re\b/g, "$1 are"], [/\b(he|she|it|that)'s\b/g, "$1 is"],
  [/\bisn't\b/g, "is not"], [/\baren't\b/g, "are not"], [/\bdon't\b/g, "do not"], [/\bdoesn't\b/g, "does not"],
];

const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");

/** El reconocimiento de voz suele escribir cifras: 20 → twenty, $5 → five dollars. */
function numberToWords(number) {
  if (number < 20) return ONES[number];
  if (number === 100) return "one hundred";
  if (number > 100) return String(number);
  const unit = number % 10;
  return TENS[Math.floor(number / 10) - 2] + (unit ? ` ${ONES[unit]}` : "");
}

const spellNumbers = (text) => text
  .replace(/\$(\d+)/g, "$1 dollars")
  .replace(/\d+/g, (digits) => numberToWords(Number(digits)))
  .replace(/-/g, " ");

/** Ignora mayúsculas, puntuación, apóstrofos tipográficos y contracciones. */
function normalize(text) {
  const clean = spellNumbers(text.toLowerCase()).replace(/[’´`]/g, "'").replace(/[.,;:!?¡¿"]/g, "").replace(/\s+/g, " ").trim();
  return CONTRACTIONS.reduce((result, [pattern, full]) => result.replace(pattern, full), clean)
    ;
}

const matchesAny = (input, answers) => answers.some((answer) => normalize(answer) === normalize(input));

Object.assign(window.App, { normalize, matchesAny });
})();
