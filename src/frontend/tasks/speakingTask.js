"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el, errorText, micIndicator, normalize, sample, spokenScore } = window.App;

const joined = (text) => text.replace(/ /g, "");

function speakingItem({ en, es }, speech) {
  const spelled = /^([A-Z] )+[A-Z]$/.test(en);
  const prompt = el("p", { className: "hint", textContent: spelled ? en : es });
  const mic = micIndicator();
  const result = el("div", { className: "feedback", role: "status" });
  const record = button(bi("🎤 Hablar", "🎤 Speak"), async () => {
    record.disabled = true;
    result.replaceChildren();
    mic.start();
    try {
      const heard = await speech.listen("en-US", mic.update);
      const expected = normalize(en);
      const said = normalize(heard);
      const score = joined(expected) === joined(said) ? 100 : spokenScore(expected, said);
      result.replaceChildren(
        el("p", {}, bi(`Entendí: «${heard}» · ${score}/100`, `I heard: “${heard}” · ${score}/100`)),
        el("p", {}, el("strong", { textContent: en })));
    } catch (error) {
      result.replaceChildren(errorText(error.message));
    } finally {
      mic.update("off");
      record.disabled = false;
    }
  });
  return el("li", {},
    el("p", {}, spelled ? bi("Pronuncia estas letras:", "Say these letters:") : bi("Dilo en inglés:", "Say it in English:")),
    prompt, el("div", { className: "actions" }, record), mic.view, result);
}

function speakingTask({ topic, speech }) {
  return el("ol", { className: "cards" }, ...sample(topic.sentences, 8).map((item) => speakingItem(item, speech)));
}

Object.assign(window.App, { speakingTask });
})();
