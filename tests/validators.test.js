import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { isValidCedula, pronounce } = loadApp();

test("valida provincia, dígito verificador y formato de la cédula", () => {
  assert.equal(isValidCedula("1710034065"), true);
  for (const bad of ["1710034064", "2510034065", "0010034065", "17100340a5", "171003406"]) {
    assert.equal(isValidCedula(bad), false, bad);
  }
});

test("las letras sueltas se pronuncian por su nombre", () => {
  assert.equal(pronounce("a"), "ei");
  assert.equal(pronounce("A E I"), "ei i ai");
});
