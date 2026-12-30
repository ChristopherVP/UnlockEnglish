"use strict";
window.App = window.App || {};

(() => {
/** Convierte el texto "a~b" de cada tema en objetos. Separa el formato del resto de la app. */
const rows = (block) => block.trim().split("\n").map((line) => line.split("~"));
const pairs = (block) => rows(block).map(([en, es]) => ({ en, es }));

const parsers = {
  fill: ([question, answers]) => ({ question, answers: answers.split("|") }),
  truefalse: ([statement, answer, explanation]) =>
    ({ statement, answer: answer === "V" ? "Verdadero" : "Falso", explanation }),
  choice: ([question, ...options]) => ({ question, options }),
  error: ([sentence, correction]) => {
    const words = sentence.split(" ");
    const wrongIndex = words.findIndex((word) => word.includes("*"));
    return { words: words.map((word) => word.replaceAll("*", "")), wrongIndex, correction };
  },
};

function createTopic({ id, title, theory, examples, vocabulary, tasks }) {
  const parsed = Object.entries(tasks).map(([task, block]) => [task, rows(block).map(parsers[task])]);
  return Object.freeze({
    id, title, theory,
    examples: pairs(examples),
    vocabulary: pairs(vocabulary),
    tasks: Object.fromEntries(parsed),
  });
}

Object.assign(window.App, { createTopic });
})();
