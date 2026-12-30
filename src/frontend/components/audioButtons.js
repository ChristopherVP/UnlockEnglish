"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;
const { bi } = window.App;

function audioButtons(speech, text, report) {
  const play = (rate) => () => {
    try {
      speech.speak(text, rate, report);
    } catch (error) {
      report(error.message);
    }
  };
  return el("span", { className: "actions" },
    button(bi("🔊 Escuchar", "🔊 Listen"), play(0.9)),
    button(bi("🐢 Lento", "🐢 Slow"), play(0.55)));
}

Object.assign(window.App, { audioButtons });
})();
