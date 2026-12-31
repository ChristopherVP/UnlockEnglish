import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { ReviewService } = loadApp();
const memory = () => {
  const data = new Map();
  return { read: (key, fallback) => data.get(key) ?? fallback, write: (key, value) => data.set(key, value) };
};

test("la corrección bloquea el avance hasta completarse y conserva los últimos fallos", () => {
  const review = new ReviewService(memory(), "ana");
  const topics = [{ id: "uno" }, { id: "dos" }];
  const miss = (answer) => ({ text: "___", clue: "x", answer });
  review.record("uno", [miss("a")]);
  review.record("uno", [miss("a"), miss("b")]);
  assert.equal(review.get("uno").items.length, 2);
  assert.equal(review.blocking(topics, "dos").id, "uno");
  review.complete("uno");
  assert.equal(review.blocking(topics, "dos"), null);
  assert.equal(review.get("uno").items.length, 2);
  review.record("uno", [miss("c")]);
  assert.equal(review.get("uno").items.map((item) => item.answer).join(), "c");
});
