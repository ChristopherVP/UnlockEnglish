"use strict";
window.App = window.App || {};

(() => {
const { spokenScore } = window.App;
const { normalize } = window.App;
const { audioButtons } = window.App;
const { button, el } = window.App;
const { bi, errorText } = window.App;
const { sample } = window.App;

const joined = (text) => text.replace(/ /g, "");

/** Solo se muestra el español; el inglés aparece después de hablar. */
function speakingItem({ en, es }, speech, report) {
  const spanish = el("p", { className: "hint", textContent: es });
  const toggle = button(bi("Ocultar / ver español", "Hide / show Spanish"), () => { spanish.hidden = !spanish.hidden; });
  const result = el("div", { className: "feedback", role: "status" });
  const record = button(bi("🎤 Hablar", "🎤 Speak"), async () => {
    record.disabled = true;
    result.replaceChildren(bi("Escuchando…", "Listening…"));
    try {
      const heard = await speech.listen();
      const expected = normalize(en);
      const said = normalize(heard);
      const score = joined(expected) === joined(said) ? 100 : spokenScore(expected, said);
      result.replaceChildren(
        el("p", {}, bi(`Entendí: «${heard}» · ${score}/100`, `I heard: “${heard}” · ${score}/100`)),
        el("p", {}, el("strong", { textContent: en })));
    } catch (error) {
      result.replaceChildren(errorText(error.message));
    } finally {
      record.disabled = false;
    }
  });
  return el("li", {}, el("p", {}, bi("Dilo en inglés:", "Say it in English:")), spanish,
    el("div", { className: "actions" }, record, toggle), audioButtons(speech, en, report), result);
}

/** Práctica opcional: no afecta al desbloqueo. */
function speakingTask({ topic, speech, report }) {
  return el("ol", { className: "cards" },
    ...sample(topic.sentences, 8).map((item) => speakingItem(item, speech, report)));
}

Object.assign(window.App, { speakingTask });
})();
