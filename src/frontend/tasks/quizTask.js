"use strict";
window.App = window.App || {};

(() => {
const { toScore } = window.App;
const { PASSING_SCORE } = window.App;
const { button, el } = window.App;
const { questionFactories } = window.App;
const { sample, shuffle } = window.App;

/** Cuestionario calificado sobre 100. Cada intento mezcla las preguntas. */
function quizTask({ taskId, items, speech, report, onScore }) {
  const container = el("div");

  function start() {
    const questions = sample(items).map((item) =>
      questionFactories[taskId](item, { speech, report, shuffle }));
    const feedbacks = questions.map(() => el("p", { className: "feedback" }));
    const result = el("p", { className: "result", role: "status" });
    const submit = el("button", { type: "submit", textContent: "Calificar" });

    const grade = (event) => {
      event.preventDefault();
      const pending = questions.filter((question) => !question.isAnswered()).length;
      if (pending > 0) {
        result.textContent = `Te faltan ${pending} preguntas.`;
        return;
      }
      const results = questions.map((question) => question.check());
      results.forEach((correct, i) => {
        feedbacks[i].textContent = correct ? "✔ Correcto" : `✘ Respuesta: ${questions[i].solution}`;
      });
      const score = toScore(results);
      try {
        onScore(score);
      } catch (error) {
        report(error.message);
        return;
      }
      submit.disabled = true;
      result.textContent = `Nota: ${score}/100. ${score >= PASSING_SCORE ? "¡Aprobado!" : "Necesitas 70."}`;
    };

    const list = questions.map((question, i) => el("li", {}, question.element, feedbacks[i]));
    container.replaceChildren(el("form", { onsubmit: grade, noValidate: true },
      el("ol", { className: "cards" }, ...list),
      el("div", { className: "actions" }, submit, button("Volver a intentar", start)),
      result));
  }

  start();
  return container;
}

Object.assign(window.App, { quizTask });
})();
