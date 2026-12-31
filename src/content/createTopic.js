"use strict";
window.App = window.App || {};

(() => {
const wordsIn = (text) => (text.match(/[A-Za-z']+/g) ?? []).map((word) => word.toLowerCase());

function parseSentence(line) {
  const [marked, es, wrong] = line.trim().split("~");
  const [, before, answer, after] = marked.match(/^(.*)\[(.+)\](.*)$/);
  return Object.freeze({ en: `${before}${answer}${after}`, es, before, answer, after, wrong: wrong.split(",") });
}

/** Crea los temas en orden. El vocabulario de cada uno son las palabras que aparecen por primera vez. */
function createTopics(sources, dictionary, learned = []) {
  const known = new Set(learned);
  return sources.map(({ id, title, theory, sentences, spell = "" }) => {
    const parsed = sentences.trim().split("\n").map(parseSentence);
    const spellWords = spell ? spell.split(" ") : [];
    const words = [...new Set([...parsed.flatMap((item) => wordsIn(item.en)), ...spellWords])];
    const fresh = words.filter((word) => !known.has(word));
    fresh.forEach((word) => known.add(word));
    const vocabulary = fresh.map((word) => ({ en: word, es: dictionary[word][0] }));
    return Object.freeze({ id, title, theory, sentences: parsed, vocabulary, spellWords });
  });
}

Object.assign(window.App, { wordsIn, createTopics });
})();
