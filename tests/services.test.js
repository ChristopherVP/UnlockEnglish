import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { JsonStore, ProgressRepository, UserRepository, AuthService, CourseService } = loadApp();

const memoryStore = () => {
  const data = new Map();
  return new JsonStore({ getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) });
};

test("registra, ingresa y rechaza una contraseña mala", async () => {
  const auth = new AuthService(new UserRepository(memoryStore()));
  await auth.register("Ana_1", "secreto1");
  assert.equal(await auth.login("ana_1", "secreto1"), "ana_1");
  await assert.rejects(auth.login("ana_1", "otra-clave"));
});

test("conserva la mejor nota y bloquea temas cerrados", () => {
  const level = { topics: [{ id: "uno" }, { id: "dos" }] };
  const course = new CourseService(level, new ProgressRepository(memoryStore()), "ana");
  course.recordScore("uno", "fill", 90);
  course.recordScore("uno", "fill", 40);
  assert.equal(course.taskScores("uno").fill, 90);
  assert.throws(() => course.recordScore("dos", "fill", 100));
});
