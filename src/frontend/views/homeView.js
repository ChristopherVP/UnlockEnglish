"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el } = window.App;

const FEATURES = [
  ["📘 Teoría clara", "📘 Clear theory", "Explicaciones en español con tablas, ejemplos, palabras nuevas y su pronunciación aproximada.", "Explanations with tables, examples, new words and pronunciation."],
  ["📝 Tareas por tema", "📝 Tasks per topic", "Completar, verdadero o falso, opción múltiple, encontrar el error y comprensión auditiva. Apruebas con 70.", "Fill in, true or false, multiple choice, find the mistake and listening. Pass with 70."],
  ["🔁 Corrección", "🔁 Review", "Lo que respondes mal se repite en «Corrección». Complétala antes de avanzar; no cambia tu nota.", "Your mistakes return in “Review”. Finish it before moving on; it does not change your score."],
  ["🎤 Voz y audio", "🎤 Voice and audio", "Escucha en velocidad normal o lenta y practica tu pronunciación con el micrófono.", "Listen at normal or slow speed and practise with your microphone."],
  ["📖 Traductor", "📖 Translator", "Traduce entre inglés y español, dicta, escucha y copia sin salir de la app.", "Translate, dictate, listen and copy without leaving the app."],
  ["📲 Instalable", "📲 Installable", "Úsala en Android, iPhone o computador. Tu avance se guarda en cada dispositivo.", "Use it on Android, iPhone or computer. Progress is saved on each device."],
];

function homeView({ displayName, summaries, onOpenLevel }) {
  const picture = (name) => el("img", { src: `assets/${name}.svg`, alt: "", width: 240, height: 150 });
  const rows = summaries.map(({ level, passed, total, unlocked }) => el("li", {}, button(
    unlocked ? bi(`${level.title[0]} · ${passed} de ${total} temas aprobados`, `${level.title[1]} · ${passed} of ${total} topics passed`)
      : bi(`🔒 ${level.title[0]} · Aprueba el nivel anterior`, `🔒 ${level.title[1]} · Pass the previous level`),
    () => onOpenLevel(level), { disabled: !unlocked })));
  return el("section", {},
    el("div", { className: "welcome" },
      el("div", {},
        el("h2", {}, bi(`¡Bienvenido, ${displayName}!`, `Welcome, ${displayName}!`)),
        el("p", {}, bi("UnlockEnglish te lleva del inglés básico hacia adelante, un tema a la vez: lees, practicas, corriges y desbloqueas el siguiente.",
          "UnlockEnglish takes you forward one topic at a time: read, practise, review and unlock the next."))),
      picture("study"), picture("talk")),
    el("details", { open: true, className: "tasks" },
      el("summary", {}, bi("Niveles", "Levels")),
      el("ol", { className: "task-list" }, ...rows)),
    el("h3", {}, bi("¿Qué encuentras en la app?", "What is inside?")),
    el("ul", { className: "features" }, ...FEATURES.map(([es, en, textEs, textEn]) =>
      el("li", {}, el("strong", {}, bi(es, en)), el("p", {}, bi(textEs, textEn))))));
}

Object.assign(window.App, { homeView });
})();
