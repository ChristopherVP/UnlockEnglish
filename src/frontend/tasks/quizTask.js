"use strict";
window.App = window.App || {};

(() => {
const { toScore } = window.App;
const { PASSING_SCORE } = window.App;
const { button, el } = window.App;
const { bi, errorText } = window.App;
const { questionFactories } = window.App;
const { sample, shuffle } = window.App;

const pick = (items) => items[Math.floor(Math.random() * items.length)];

/** Cuestionario calificado sobre 100. Cada intento mezcla las preguntas. */
function quizTask({ taskId, topic, speech, report, onScore, onMistakes }) {
  const container = el("div");
  const tools = { speech, report, shuffle, pick };

  function start() {
    const questions = sample(questionFactories[taskId](topic, tools)).map((create) => create());
    const feedbacks = questions.map(() => el("p", { className: "feedback" }));
    const result = el("p", { className: "result", role: "status" });
    const submit = el("button", { type: "submit" }, bi("Calificar", "Grade"));

    const grade = (event) => {
      event.preventDefault();
      const pending = questions.filter((question) => !question.isAnswered()).length;
      if (pending > 0) {
        result.replaceChildren(bi(`Te faltan ${pending} preguntas.`, `${pending} questions left.`));
        return;
      }
      const results = questions.map((question) => question.check());
      results.forEach((correct, i) => {
        feedbacks[i].replaceChildren(correct
          ? bi("✔ Correcto", "✔ Correct")
          : bi(`✘ Respuesta: ${questions[i].solution}`, `✘ Answer: ${questions[i].solution}`));
      });
      const score = toScore(results);
      try {
        onScore(score);
        onMistakes(questions.filter((_, i) => !results[i]).map((question) => question.review));
      } catch (error) {
        result.replaceChildren(errorText(error.message));
        return;
      }
      submit.disabled = true;
      const passed = score >= PASSING_SCORE;
      result.replaceChildren(bi(`Nota: ${score}/100. ${passed ? "¡Aprobado!" : "Necesitas 70."}`,
        `Score: ${score}/100. ${passed ? "Passed!" : "You need 70."}`));
    };

    const list = questions.map((question, i) => el("li", {}, question.element, feedbacks[i]));
    container.replaceChildren(el("form", { onsubmit: grade, noValidate: true },
      el("ol", { className: "cards" }, ...list),
      el("div", { className: "actions" }, submit, button(bi("Volver a intentar", "Try again"), start)),
      result));
  }

  start();
  return container;
}

Object.assign(window.App, { quizTask });
})();
