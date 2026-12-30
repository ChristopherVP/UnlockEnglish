"use strict";
window.App = window.App || {};

(() => {
const { dictionary } = window.App;
const LETTER_NAMES = Object.fromEntries(
  "ei bi si di i ef yi eich ai yei kei el em en ou pi kiu ar es ti iu vi dábol-iu eks uái zi"
    .split(" ").map((name, index) => [String.fromCharCode(97 + index), name]));

function pronounce(phrase) {
  const words = phrase.match(/[A-Za-z']+/g) ?? [];
  const spelled = words.every((word) => word.length === 1);
  return words.map((word) => {
    const key = word.toLowerCase();
    return (spelled ? LETTER_NAMES[key] : dictionary[key]?.[1]) ?? word;
  }).join(" ");
}

Object.assign(window.App, { pronounce });
})();
