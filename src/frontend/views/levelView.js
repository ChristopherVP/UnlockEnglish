"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;

function levelView({ level, overview, onOpen }) {
  const passed = overview.filter((entry) => entry.passed).length;
  const cards = overview.map(({ topic, score, passed: isPassed, unlocked }, index) => {
    const state = isPassed ? `✔ Aprobado · ${score}/100` : unlocked ? `Disponible · ${score}/100` : "🔒 Bloqueado";
    return el("li", {},
      el("h3", { textContent: `${index + 1}. ${topic.title}` }),
      el("p", { textContent: state }),
      button(unlocked ? "Abrir tema" : "Aprueba el anterior", () => onOpen(topic.id), { disabled: !unlocked }));
  });
  return el("section", {},
    el("h2", { textContent: level.title }),
    el("p", { textContent: `Temas aprobados: ${passed} de ${overview.length}` }),
    el("progress", { max: overview.length, value: passed, ariaLabel: "Avance del nivel" }),
    el("ol", { className: "cards plain" }, ...cards));
}

Object.assign(window.App, { levelView });
})();
