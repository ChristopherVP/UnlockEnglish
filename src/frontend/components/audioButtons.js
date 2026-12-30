"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;

function audioButtons(speech, text, report) {
  const play = (rate) => () => {
    try {
      speech.speak(text, rate, report);
    } catch (error) {
      report(error.message);
    }
  };
  return el("span", { className: "actions" },
    button("🔊 Escuchar", play(0.9)),
    button("🐢 Lento", play(0.55)));
}

Object.assign(window.App, { audioButtons });
})();
