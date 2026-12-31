"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el } = window.App;

const waveform = () => el("span", { className: "wave", ariaHidden: "true" },
  ...Array.from({ length: 16 }, (_, index) => el("i", { style: `--i:${index}` })));

function audioButtons(speech, text, report) {
  let slow = false;
  const player = el("span", { className: "player" });
  const finish = () => player.classList.remove("active");
  const play = button("▶", () => {
    try {
      speech.speak(text, slow ? 0.55 : 0.9, report, { onEnd: finish });
      player.classList.add("active");
    } catch (error) {
      report(error.message);
    }
  }, { className: "play", ariaLabel: "Reproducir / Play" });
  const speed = button("🐢", () => {
    slow = !slow;
    speed.setAttribute("aria-pressed", String(slow));
  }, { ariaPressed: "false", title: "Lento / Slow" });
  player.append(play, waveform(), speed);
  return player;
}

function micIndicator() {
  const label = el("span", {});
  const view = el("div", { className: "mic", role: "status", hidden: true }, waveform(), label);
  const update = (state, heard) => {
    view.hidden = state === "off";
    view.classList.toggle("active", state === "hearing");
    label.replaceChildren(heard ? `«${heard}»` : state === "hearing"
      ? bi("Te estoy oyendo…", "I can hear you…") : bi("Micrófono listo, habla ahora", "Mic ready, speak now"));
  };
  const start = () => {
    view.hidden = false;
    label.replaceChildren(bi("Activando micrófono, espera…", "Starting mic, wait…"));
  };
  return Object.freeze({ view, update, start });
}

Object.assign(window.App, { audioButtons, micIndicator });
})();
