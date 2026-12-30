"use strict";
window.App = window.App || {};

(() => {
const { dictionary } = window.App;

const pronounce = (phrase) => (phrase.match(/[A-Za-z']+/g) ?? [])
  .map((word) => dictionary[word.toLowerCase()]?.[1] ?? word).join(" ");

Object.assign(window.App, { pronounce });
})();
