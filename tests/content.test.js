import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { levels } = loadApp();

for (const topic of levels[0].topics) {
  test(`contenido válido: ${topic.title}`, () => {
    assert.ok(topic.examples.length >= 10 && topic.vocabulary.length >= 10);
    for (const list of Object.values(topic.tasks)) assert.ok(list.length >= 10);
    for (const item of topic.tasks.error) assert.ok(item.wrongIndex >= 0 && item.correction);
    for (const item of topic.tasks.choice) assert.equal(new Set(item.options).size, item.options.length);
    for (const item of topic.tasks.truefalse) assert.ok(item.explanation);
    for (const item of topic.tasks.fill) assert.ok(item.answers?.[0]);
  });
}
