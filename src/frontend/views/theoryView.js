"use strict";
window.App = window.App || {};

(() => {
const { audioButtons } = window.App;
const { el, table } = window.App;
const { bi } = window.App;

const text = ([es, en = es], prefix = "") => (es === en ? `${prefix}${es}` : bi(`${prefix}${es}`, `${prefix}${en}`));

function theoryBlock(block) {
  if (block.type === "table") return table(block.rows.map((row) => row.map((cell) => text(cell))));
  return el(block.type === "h" ? "h4" : "p", {}, text(block.text));
}

function section(title, count, content) {
  return el("details", { open: true }, el("summary", {}, title, ` (${count})`), content);
}

function theoryView(topic, { speech, report, pronounce }) {
  const phraseTable = (phrases) => table([
    [bi("Inglés", "English"), bi("Pronunciación", "Pronunciation"), bi("Español", "Spanish"), "Audio"],
    ...phrases.map(({ en, es }) => [en, pronounce(en), es, audioButtons(speech, en, report)]),
  ]);
  return el("article", {},
    ...topic.theory.map(theoryBlock),
    section(bi("Ejemplos", "Examples"), topic.sentences.length, phraseTable(topic.sentences)),
    section(bi("Palabras nuevas", "New words"), topic.vocabulary.length, phraseTable(topic.vocabulary)));
}

Object.assign(window.App, { theoryView });
})();
