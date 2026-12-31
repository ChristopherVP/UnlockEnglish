import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { levels, dictionary, wordsIn } = loadApp();
const known = new Set();

for (const topic of levels.flatMap((level) => level.topics)) {
  topic.vocabulary.forEach(({ en }) => known.add(en));
  const heard = [...topic.sentences.flatMap((item) => wordsIn(item.en)), ...topic.spellWords];

  test(`contenido válido: ${topic.title[0]}`, () => {
    assert.ok(topic.sentences.length >= 10);
    for (const item of topic.sentences) {
      assert.ok(item.es && item.answer);
      assert.ok(item.wrong.length >= 2 && !item.wrong.includes(item.answer));
    }
  });

  const unknown = heard.filter((word) => !known.has(word) || !dictionary[word]);
  test(`solo usa palabras ya enseñadas: ${topic.title[0]}`, () => assert.equal(unknown.join(", "), ""));
}
