"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;
const { bi } = window.App;

function levelView({ level, overview, onOpen, onBack }) {
  const passed = overview.filter((entry) => entry.passed).length;
  const cards = overview.map(({ topic, score, passed: isPassed, unlocked }, index) => {
    const state = isPassed ? bi(`✔ Aprobado · ${score}/100`, `✔ Passed · ${score}/100`)
      : unlocked ? bi(`Disponible · ${score}/100`, `Available · ${score}/100`) : bi("🔒 Bloqueado", "🔒 Locked");
    const label = unlocked ? bi("Abrir tema", "Open topic") : bi("Aprueba el anterior", "Pass the previous one");
    return el("li", {},
      el("h3", {}, `${index + 1}. `, bi(...topic.title)),
      el("p", {}, state),
      button(label, () => onOpen(topic.id), { disabled: !unlocked }));
  });
  return el("section", {},
    button(bi("← Inicio", "← Home"), onBack),
    el("h2", {}, bi(...level.title)),
    el("p", {}, bi(`Temas aprobados: ${passed} de ${overview.length}`, `Topics passed: ${passed} of ${overview.length}`)),
    el("progress", { max: overview.length, value: passed, ariaLabel: "Avance del nivel" }),
    el("ol", { className: "cards plain" }, ...cards));
}

Object.assign(window.App, { levelView });
})();
