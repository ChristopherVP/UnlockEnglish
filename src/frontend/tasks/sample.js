"use strict";
window.App = window.App || {};

(() => {
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const sample = (items, size = 10) => shuffle(items).slice(0, size);

Object.assign(window.App, { shuffle, sample });
})();
