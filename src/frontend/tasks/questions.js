"use strict";
window.App = window.App || {};

(() => {
/*
 * Cada tipo de tarea crea preguntas con la misma forma:
 *   { element, isAnswered(), check() -> boolean, solution }
 */
const { matchesAny } = window.App;
const { audioButtons } = window.App;
const { button, el } = window.App;
const { bi } = window.App;

let groupCounter = 0;

const instruction = (es, en) => el("p", {}, el("strong", {}, bi(es, en)));
const hint = (es) => el("p", { className: "hint", textContent: `🇪🇨 ${es}` });
const reviewOf = (item) => ({ text: `${item.before}___${item.after}`, clue: item.es, answer: item.answer });
const withReview = (question, review) => ({ ...question, review });
const blanked = ({ before, after }) => el("p", { textContent: `${before}___${after}` });

function textQuestion(content, answers, solution = answers[0]) {
  const input = el("input", { type: "text", autocomplete: "off", maxLength: 100, ariaLabel: "Respuesta" });
  return {
    element: el("div", {}, ...content, input),
    isAnswered: () => input.value.trim() !== "",
    check: () => matchesAny(input.value, answers),
    solution,
  };
}

/** options: [{ value, label }] */
function optionQuestion(content, options, answer, solution) {
  groupCounter += 1;
  const inputs = options.map(({ value }) => el("input", { type: "radio", name: `group-${groupCounter}`, value }));
  const selected = () => inputs.find((input) => input.checked)?.value;
  return {
    element: el("fieldset", {}, ...content,
      ...options.map(({ label }, i) => el("label", { className: "option" }, inputs[i], " ", label))),
    isAnswered: () => selected() !== undefined,
    check: () => selected() === answer,
    solution,
  };
}

const trueFalseOptions = () => [
  { value: "true", label: bi("Verdadero", "True") },
  { value: "false", label: bi("Falso", "False") },
];

function sentenceTruth(item, { pick }) {
  const isTrue = Math.random() < 0.5;
  const word = isTrue ? item.answer : pick(item.wrong);
  const content = [instruction("La oración es correcta y coincide con el español:", "The sentence is correct and matches the Spanish:"),
    el("p", { textContent: `${item.before}${word}${item.after}` }), hint(item.es)];
  return withReview(optionQuestion(content, trueFalseOptions(), String(isTrue), item.en), reviewOf(item));
}

function meaningTruth(word, vocabulary, { pick }) {
  const others = vocabulary.filter((entry) => entry.es !== word.es);
  const isTrue = others.length === 0 || Math.random() < 0.5;
  const meaning = isTrue ? word.es : pick(others).es;
  const content = [instruction("¿Verdadero o falso?", "True or false?"),
    el("p", {}, `«${word.en}» = «${meaning}»`)];
  return withReview(optionQuestion(content, trueFalseOptions(), String(isTrue), `${word.en} = ${word.es}`), { text: "", clue: word.es, answer: word.en });
}

function errorQuestion(item, { pick }) {
  const wrong = pick(item.wrong);
  const words = `${item.before}${wrong}${item.after}`.split(" ");
  const wrongIndex = item.before.split(" ").length - 1;
  let chosen = null;
  const buttons = words.map((word, index) => button(word, () => {
    chosen = index;
    buttons.forEach((other, i) => other.setAttribute("aria-pressed", String(i === index)));
  }, { ariaPressed: "false" }));
  return {
    element: el("fieldset", {},
      instruction("Toca la palabra incorrecta (compara con el español):", "Tap the wrong word (compare with the Spanish):"),
      hint(item.es), el("div", { className: "actions" }, ...buttons)),
    isAnswered: () => chosen !== null,
    check: () => chosen === wrongIndex,
    solution: `«${wrong}» → «${item.answer}»`,
    review: reviewOf(item),
  };
}

function listeningQuestion(spoken, expected, { speech, report }) {
  const content = [instruction("Escucha y escribe en inglés:", "Listen and write in English:"),
    audioButtons(speech, spoken, report)];
  return withReview(textQuestion(content, [expected]), { text: "", clue: "", answer: expected, spoken });
}

/** Cada fábrica recibe el tema y devuelve la lista de preguntas posibles. */
const questionFactories = {
  fill: (topic) => topic.sentences.map((item) => () => withReview(textQuestion(
    [instruction("Completa la palabra que falta:", "Fill in the missing word:"), blanked(item), hint(item.es)],
    [item.answer, item.en], item.answer), reviewOf(item))),

  choice: (topic, tools) => topic.sentences.map((item) => () => withReview(optionQuestion(
    [instruction("Elige la opción correcta:", "Choose the correct option:"), blanked(item), hint(item.es)],
    tools.shuffle([item.answer, ...item.wrong]).map((value) => ({ value, label: value })),
    item.answer, item.answer), reviewOf(item))),

  truefalse: (topic, tools) => topic.sentences.map((item, i) => () => {
    const word = topic.vocabulary.filter((entry) => entry.en.length > 1)[i];
    return i % 2 && word ? meaningTruth(word, topic.vocabulary, tools) : sentenceTruth(item, tools);
  }),

  error: (topic, tools) => topic.sentences.map((item) => () => errorQuestion(item, tools)),

  listening: (topic, tools) => (topic.spellWords.length
    ? topic.spellWords.map((word) => () => listeningQuestion(word.toUpperCase().split("").join(". "), word, tools))
    : topic.sentences.map((item) => () => listeningQuestion(item.en, item.en, tools))),
};

Object.assign(window.App, { questionFactories });
})();
