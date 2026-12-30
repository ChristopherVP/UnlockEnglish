"use strict";
window.App = window.App || {};

(() => {
const { matchesAny } = window.App;
const { audioButtons } = window.App;
const { button, el } = window.App;

/*
 * Cada tipo de tarea crea preguntas con la misma forma:
 *   { element, isAnswered(), check() -> boolean, solution }
 * Así el cuestionario funciona con cualquiera sin conocer sus detalles.
 */

let groupCounter = 0;

function textQuestion(prompt, answers, extra = null) {
  const input = el("input", { type: "text", autocomplete: "off", maxLength: 100 });
  return {
    element: el("div", {}, el("label", {}, prompt, input), extra),
    isAnswered: () => input.value.trim() !== "",
    check: () => matchesAny(input.value, answers),
    solution: answers[0],
  };
}

function optionQuestion(prompt, options, answer) {
  groupCounter += 1;
  const inputs = options.map((value) => el("input", { type: "radio", name: `group-${groupCounter}`, value }));
  const selected = () => inputs.find((input) => input.checked)?.value;
  return {
    element: el("fieldset", {}, el("legend", { textContent: prompt }),
      ...inputs.map((input) => el("label", { className: "option" }, input, ` ${input.value}`))),
    isAnswered: () => selected() !== undefined,
    check: () => selected() === answer,
    solution: answer,
  };
}

function errorQuestion({ words, wrongIndex, correction }) {
  let chosen = null;
  const buttons = words.map((word, index) => button(word, () => {
    chosen = index;
    buttons.forEach((item, i) => item.setAttribute("aria-pressed", String(i === index)));
  }, { ariaPressed: "false" }));
  return {
    element: el("fieldset", {}, el("legend", { textContent: "Toca la palabra incorrecta o que sobra:" }),
      el("div", { className: "actions" }, ...buttons)),
    isAnswered: () => chosen !== null,
    check: () => chosen === wrongIndex,
    solution: `«${words[wrongIndex]}» → ${correction}`,
  };
}

const questionFactories = {
  fill: (item) => textQuestion(item.question, item.answers),
  truefalse: (item) => {
    const question = optionQuestion(item.statement, ["Verdadero", "Falso"], item.answer);
    return { ...question, solution: `${item.answer}. ${item.explanation}` };
  },
  choice: (item, { shuffle }) => optionQuestion(item.question, shuffle(item.options), item.options[0]),
  error: (item) => errorQuestion(item),
  listening: (item, { speech, report }) =>
    textQuestion("Escucha y escribe la frase en inglés:", [item.en], audioButtons(speech, item.en, report)),
};

Object.assign(window.App, { questionFactories });
})();
