import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { matchesAny, toScore, REQUIRED_TASKS, isTopicPassed, isUnlocked } = loadApp();

const all = (score) => Object.fromEntries(REQUIRED_TASKS.map((task) => [task, score]));
const topics = [{ id: "uno" }, { id: "dos" }];

test("aprueba con 70 y todas las tareas", () => assert.equal(isTopicPassed(all(70)), true));
test("no aprueba con 69", () => assert.equal(isTopicPassed(all(69)), false));
test("no aprueba si falta una tarea", () => {
  const { listening, ...incomplete } = all(100);
  assert.equal(isTopicPassed(incomplete), false);
});
test("no permite saltarse temas", () => {
  assert.equal(isUnlocked(topics, {}, "dos"), false);
  assert.equal(isUnlocked(topics, { uno: all(80) }, "dos"), true);
});
test("acepta contracciones y puntuación", () => assert.equal(matchesAny("She isn’t here", ["She is not here."]), true));
test("calcula la nota sobre 100", () => assert.equal(toScore([true, true, false]), 67));
