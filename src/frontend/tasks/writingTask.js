"use strict";
window.App = window.App || {};

(() => {
const { wordsIn } = window.App;
const { el } = window.App;
const { bi } = window.App;

/** Escritura libre opcional: cuenta palabras, no califica la gramática. */
function writingTask() {
  const counter = el("p", { className: "result", role: "status" });
  const update = (text) => {
    const count = wordsIn(text).length;
    const ok = count >= 40 && count <= 60;
    counter.replaceChildren(bi(`Palabras: ${count} (meta: 40 a 60)${ok ? " ✔" : ""}`,
      `Words: ${count} (goal: 40 to 60)${ok ? " ✔" : ""}`));
  };
  const area = el("textarea", { rows: 8, maxLength: 1000, oninput: () => update(area.value) });
  update("");
  return el("div", {},
    el("label", {}, bi("Escribe en inglés sobre ti: nombre, edad, país, familia y gustos.",
      "Write about yourself: name, age, country, family and likes."), area),
    counter);
}

Object.assign(window.App, { writingTask });
})();
