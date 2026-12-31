"use strict";
window.App = window.App || {};

(() => {
const { audioButtons, bi, button, el, matchesAny } = window.App;

function reviewQuestion({ text, clue, answer, spoken }, speech, report) {
  const input = el("input", { type: "text", autocomplete: "off", maxLength: 100, ariaLabel: "Respuesta / Answer" });
  const feedback = el("p", { className: "feedback" });
  const element = el("li", {},
    el("p", {}, el("strong", {}, spoken ? bi("Escucha y escribe en inglés:", "Listen and write in English:")
      : bi("Escribe la respuesta en inglés:", "Write the answer in English:"))),
    ...(spoken ? [audioButtons(speech, spoken, report)] : []),
    el("p", { textContent: text }), el("p", { className: "hint", textContent: clue }), input, feedback);
  const check = () => {
    const correct = matchesAny(input.value, [answer]);
    feedback.replaceChildren(correct ? bi("✔ Correcto", "✔ Correct") : bi(`✘ Respuesta: ${answer}`, `✘ Answer: ${answer}`));
    return correct;
  };
  return { element, check };
}

function reviewTask({ items, speech, report, onComplete }) {
  const container = el("div");
  function start() {
    const questions = items.map((item) => reviewQuestion(item, speech, report));
    const result = el("p", { className: "result", role: "status" });
    const grade = () => {
      const failed = questions.map((question) => question.check()).filter((correct) => !correct).length;
      if (failed === 0) onComplete();
      result.replaceChildren(failed === 0
        ? bi("Corrección completada. Ya puedes avanzar.", "Review completed. You can move on.")
        : bi(`Te faltan ${failed}. Revisa la respuesta y vuelve a intentar.`, `${failed} left. Check the answer and try again.`));
    };
    container.replaceChildren(el("ol", { className: "cards" }, ...questions.map((question) => question.element)),
      el("div", { className: "actions" }, button(bi("Revisar", "Check"), grade, { className: "primary" }),
        button(bi("Volver a intentar", "Try again"), start)), result);
  }
  start();
  return container;
}

Object.assign(window.App, { reviewTask });
})();
