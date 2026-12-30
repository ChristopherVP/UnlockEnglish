"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el, errorText, knownPronunciation, normalize, spokenScore } = window.App;

function createTranslator({ toggle, speech, service }) {
  let from = "en";
  let translation = "";
  let version = 0;
  const input = el("textarea", { rows: 3, maxLength: 450, ariaLabel: "Texto / Text" });
  const output = el("div", { className: "translation", role: "status" });
  const message = el("div", { role: "status" });
  const direction = button("", () => swap(), { className: "direction" });
  const dialog = el("dialog", { className: "translator" });

  const english = () => (from === "en" ? input.value.trim() : translation);
  const fail = (error) => message.replaceChildren(errorText(error.message ?? error));

  function reset() {
    version += 1;
    translation = "";
    output.replaceChildren();
    message.replaceChildren();
  }

  function swap() {
    const previous = translation;
    from = from === "en" ? "es" : "en";
    if (previous) input.value = previous;
    reset();
    direction.replaceChildren(from === "en"
      ? bi("Inglés ⇄ Español", "English ⇄ Spanish")
      : bi("Español ⇄ Inglés", "Spanish ⇄ English"));
  }

  async function translate() {
    reset();
    const request = version;
    message.replaceChildren(bi("Traduciendo…", "Translating…"));
    try {
      const result = await service.translate(input.value, from, from === "en" ? "es" : "en");
      if (request !== version) return;
      translation = result;
      message.replaceChildren();
      const sound = knownPronunciation(english());
      output.replaceChildren(el("p", {}, el("strong", { textContent: result })),
        ...(sound ? [el("p", { className: "hint", textContent: `🔈 ${sound}` })] : []));
    } catch (error) {
      if (request === version) fail(error);
    }
  }

  async function dictate() {
    message.replaceChildren(bi("Escuchando…", "Listening…"));
    try {
      input.value = await speech.listen(from === "en" ? "en-US" : "es-EC");
      await translate();
    } catch (error) {
      fail(error);
    }
  }

  function play(rate) {
    try {
      if (!english()) throw new Error("Primero escribe o traduce un texto.");
      speech.speak(english(), rate, fail);
    } catch (error) {
      fail(error);
    }
  }

  async function practice() {
    try {
      const expected = english();
      if (!expected) throw new Error("Primero escribe o traduce un texto.");
      message.replaceChildren(bi("Di la frase en inglés…", "Say the phrase in English…"));
      const heard = await speech.listen("en-US");
      const score = spokenScore(normalize(expected), normalize(heard));
      message.replaceChildren(bi(`Entendí: «${heard}» · ${score}/100`, `I heard: “${heard}” · ${score}/100`));
    } catch (error) {
      fail(error);
    }
  }

  function close() {
    if (!dialog.open) return false;
    dialog.close();
    return true;
  }

  input.addEventListener("input", reset);
  dialog.addEventListener("close", reset);
  dialog.append(
    el("h2", {}, bi("Traductor", "Translator")),
    direction,
    input,
    el("div", { className: "actions" },
      button(bi("Traducir", "Translate"), translate, { className: "primary" }),
      button(bi("🎤 Dictar", "🎤 Dictate"), dictate)),
    output,
    el("div", { className: "actions" },
      button(bi("🔊 Escuchar inglés", "🔊 Listen"), () => play(0.9)),
      button(bi("🐢 Lento", "🐢 Slow"), () => play(0.55)),
      button(bi("🎯 Practicar pronunciación", "🎯 Practice pronunciation"), practice)),
    message,
    el("div", { className: "actions" }, button(bi("Cerrar", "Close"), close)));
  document.body.append(dialog);
  from = "es";
  swap();
  toggle.replaceChildren(bi("📖 Traductor", "📖 Translator"));
  toggle.addEventListener("click", () => dialog.showModal());

  return Object.freeze({
    enable() { toggle.hidden = false; },
    disable() {
      toggle.hidden = true;
      close();
      input.value = "";
    },
    close,
  });
}

Object.assign(window.App, { createTranslator });
})();
