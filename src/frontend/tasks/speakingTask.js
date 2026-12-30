"use strict";
window.App = window.App || {};

(() => {
const { spokenScore } = window.App;
const { normalize } = window.App;
const { audioButtons } = window.App;
const { button, el } = window.App;
const { sample } = window.App;

function speakingItem({ en, es }, speech, report) {
  const result = el("p", { className: "feedback", role: "status" });
  const record = button("🎤 Hablar", async () => {
    record.disabled = true;
    result.textContent = "Escuchando…";
    try {
      const heard = await speech.listen();
      const score = spokenScore(normalize(en), normalize(heard));
      result.textContent = `Entendí: «${heard}» · ${score}/100`;
    } catch (error) {
      result.textContent = error.message;
    } finally {
      record.disabled = false;
    }
  });
  return el("li", {}, el("strong", { textContent: en }), el("p", { textContent: es }),
    audioButtons(speech, en, report), record, result);
}

/** Práctica opcional: no afecta al desbloqueo. */
function speakingTask({ items, speech, report }) {
  return el("ol", { className: "cards" }, ...sample(items, 8).map((item) => speakingItem(item, speech, report)));
}

Object.assign(window.App, { speakingTask });
})();
