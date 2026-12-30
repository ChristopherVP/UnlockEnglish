"use strict";
window.App = window.App || {};

(() => {
const { audioButtons } = window.App;
const { el, table } = window.App;

function theoryBlock({ type, value }) {
  if (type === "table") return table(value);
  const tag = type === "h" ? "h4" : "p";
  return el(tag, { textContent: type === "tip" ? `• ${value}` : value });
}

function phraseTable(title, phrases, { speech, report, pronounce }) {
  const rows = phrases.map(({ en, es }) => [en, pronounce(en), es, audioButtons(speech, en, report)]);
  return el("details", { open: true }, el("summary", { textContent: `${title} (${phrases.length})` }),
    table([["Inglés", "Pronunciación", "Español", "Audio"], ...rows]));
}

function theoryView(topic, tools) {
  return el("article", {},
    ...topic.theory.map(theoryBlock),
    phraseTable("Ejemplos", topic.examples, tools),
    phraseTable("Vocabulario", topic.vocabulary, tools));
}

Object.assign(window.App, { theoryView });
})();
