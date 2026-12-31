"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el, errorText, knownPronunciation, micIndicator, normalize, spokenScore } = window.App;
const LANGS = { en: { es: "Inglés", en: "English", voice: "en-US" }, es: { es: "Español", en: "Spanish", voice: "es-US" } };
const other = (lang) => (lang === "en" ? "es" : "en");

function createTranslator({ toggle, speech, service }) {
  let from = "es";
  let translation = "";
  let version = 0;
  let timer = 0;
  const input = el("textarea", { rows: 5, maxLength: 450, ariaLabel: "Texto / Text", placeholder: "…" });
  const output = el("p", { className: "translation", role: "status" });
  const sound = el("p", { className: "hint" });
  const message = el("div", { role: "status" });
  const sourceTitle = el("strong", {});
  const targetTitle = el("strong", {});
  const mic = micIndicator();
  const dialog = el("dialog", { className: "translator" });
  const english = () => (from === "en" ? input.value.trim() : translation);
  const fail = (error) => message.replaceChildren(errorText(error.message ?? error));
  const title = (lang) => bi(LANGS[lang].es, LANGS[lang].en);

  function reset() {
    version += 1;
    clearTimeout(timer);
    translation = "";
    output.textContent = "";
    sound.textContent = "";
    message.replaceChildren();
  }

  async function translate() {
    reset();
    if (!input.value.trim()) return;
    const request = version;
    try {
      const result = await service.translate(input.value, from, other(from));
      if (request !== version) return;
      translation = result;
      output.textContent = result;
      const guide = knownPronunciation(english());
      sound.textContent = guide ? `🔈 ${guide}` : "";
    } catch (error) {
      if (request === version) fail(error);
    }
  }

  function swap() {
    const previous = translation;
    from = other(from);
    if (previous) input.value = previous;
    sourceTitle.replaceChildren(title(from));
    targetTitle.replaceChildren(title(other(from)));
    translate();
  }

  async function dictate() {
    mic.start();
    try {
      input.value = await speech.listen(LANGS[from].voice, mic.update);
      await translate();
    } catch (error) {
      fail(error);
    } finally {
      mic.update("off");
    }
  }

  function say(text, lang) {
    try {
      if (!text) throw new Error("Primero escribe o traduce un texto.");
      speech.speak(text, 0.85, fail, { lang: LANGS[lang].voice });
    } catch (error) {
      fail(error);
    }
  }

  async function practice() {
    const expected = english();
    if (!expected) return fail("Primero escribe o traduce un texto.");
    mic.start();
    try {
      const heard = await speech.listen("en-US", mic.update);
      const score = spokenScore(normalize(expected), normalize(heard));
      message.replaceChildren(bi(`Entendí: «${heard}» · ${score}/100`, `I heard: “${heard}” · ${score}/100`));
    } catch (error) {
      fail(error);
    } finally {
      mic.update("off");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(translation);
      message.replaceChildren(bi("Copiado", "Copied"));
    } catch (error) {
      console.error("No se pudo copiar:", error);
      fail("No se pudo copiar el texto.");
    }
  }

  function close() {
    if (!dialog.open) return false;
    speech.stop();
    dialog.close();
    return true;
  }

  input.addEventListener("input", () => {
    reset();
    timer = setTimeout(translate, 900);
  });
  dialog.addEventListener("cancel", () => speech.stop());
  dialog.append(
    el("header", {}, el("h2", {}, bi("Traductor", "Translator")), button("✕", close, { ariaLabel: "Cerrar / Close" })),
    el("div", { className: "panes" },
      el("section", {}, sourceTitle, input, el("div", { className: "actions" },
        button("🎤", dictate, { title: "Dictar / Dictate" }),
        button("🔊", () => say(input.value.trim(), from), { title: "Escuchar / Listen" }))),
      button("⇄", swap, { className: "swap", ariaLabel: "Intercambiar / Swap" }),
      el("section", { className: "target" }, targetTitle, output, sound, el("div", { className: "actions" },
        button("🔊", () => say(translation, other(from)), { title: "Escuchar / Listen" }),
        button("📋", copy, { title: "Copiar / Copy" })))),
    mic.view,
    button(bi("🎯 Practicar pronunciación en inglés", "🎯 Practice English pronunciation"), practice),
    message);
  document.body.append(dialog);
  swap();
  toggle.replaceChildren(bi("📖 Traductor", "📖 Translator"));
  toggle.addEventListener("click", () => dialog.showModal());

  return Object.freeze({
    enable() { toggle.hidden = false; },
    disable() {
      toggle.hidden = true;
      close();
      input.value = "";
      reset();
    },
    close,
  });
}

Object.assign(window.App, { createTranslator });
})();
