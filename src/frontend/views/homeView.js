"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el } = window.App;

function homeView({ displayName, overview, onOpenLevel }) {
  const passed = overview.filter((entry) => entry.passed).length;
  const completed = passed === overview.length;
  const picture = (name) => el("img", { src: `assets/${name}.svg`, alt: "", width: 240, height: 150 });
  const secondLevel = completed
    ? bi("Nivel A2 · ¡Desbloqueado! Contenido próximamente", "Level A2 · Unlocked! Content coming soon")
    : bi("🔒 Nivel A2 · Aprueba todo A1 para desbloquearlo", "🔒 Level A2 · Pass all of A1 to unlock it");
  return el("section", { className: "home" },
    el("div", { className: "welcome" },
      el("div", {},
        el("h2", {}, bi(`¡Bienvenido, ${displayName}!`, `Welcome, ${displayName}!`)),
        el("p", {}, bi("Aprende inglés paso a paso: teoría, audio, tareas y un traductor. Aprueba cada tema con 70 para desbloquear el siguiente.",
          "Learn English step by step: theory, audio, tasks and a translator. Pass each topic with 70 to unlock the next."))),
      picture("study"), picture("talk")),
    el("details", { open: true, className: "tasks" },
      el("summary", {}, bi("Niveles", "Levels")),
      el("ol", { className: "task-list" },
        el("li", {}, button(bi(`Nivel A1 · ${passed} de ${overview.length} temas aprobados`, `Level A1 · ${passed} of ${overview.length} topics passed`), onOpenLevel)),
        el("li", {}, button(secondLevel, () => {}, { disabled: true })))));
}

Object.assign(window.App, { homeView });
})();
