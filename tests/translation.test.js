import assert from "node:assert/strict";
import { test } from "node:test";
import { loadApp } from "./loadApp.js";

const { TranslationService } = loadApp();
const reply = (body) => async () => ({ ok: true, json: async () => body });

test("usa el diccionario propio para palabras sueltas", async () => {
  const service = new TranslationService(async () => assert.fail("no debe llamar a internet"));
  assert.equal(await service.translate(" Red ", "en", "es"), "rojo");
});

test("traduce en línea y avisa de errores", async () => {
  const ok = new TranslationService(reply({ responseStatus: 200, responseData: { translatedText: "show" } }));
  assert.equal(await ok.translate("mostrar", "es", "en"), "show");
  await assert.rejects(ok.translate("   ", "es", "en"));
  const limited = new TranslationService(reply({ responseStatus: 429 }));
  await assert.rejects(limited.translate("hola", "es", "en"), /no está disponible/);
});
