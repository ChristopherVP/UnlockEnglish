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
  const data = { cedula: "1710034065", username: "Ana_1", fullName: "Perez Ana", password: "secreto1", repeat: "secreto1", question: "¿Mascota?", answer: "Firuláis" };
  await auth.register(data);
  await assert.rejects(auth.register(data), /usuario ya existe/);
  await assert.rejects(auth.register({ ...data, username: "otra" }), /cédula ya tiene/);
  assert.equal(await auth.login("ana_1", "secreto1"), "Ana_1");
  await assert.rejects(auth.login("ana_1", "otra-clave"));
  const reset = { cedula: data.cedula, password: "nueva1234", repeat: "nueva1234" };
  await assert.rejects(auth.resetPassword({ ...reset, answer: "mal" }));
  await auth.resetPassword({ ...reset, answer: " firulais " });
  assert.equal(await auth.login("ANA_1", "nueva1234"), "Ana_1");
});

test("conserva la mejor nota y bloquea temas cerrados", () => {
  const level = { topics: [{ id: "uno" }, { id: "dos" }] };
  const course = new CourseService(level, new ProgressRepository(memoryStore()), "ana");
  course.recordScore("uno", "fill", 90);
  course.recordScore("uno", "fill", 40);
  assert.equal(course.taskScores("uno").fill, 90);
  assert.throws(() => course.recordScore("dos", "fill", 100));
});
