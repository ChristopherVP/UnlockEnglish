"use strict";
window.App = window.App || {};

(() => {
const pronombres = window.App.topic_pronombres;
const tobe = window.App.topic_tobe;
const articulos = window.App.topic_articulos;
const plurales = window.App.topic_plurales;
const have = window.App.topic_have;
const negativas = window.App.topic_negativas;
const preguntas = window.App.topic_preguntas;
const presente = window.App.topic_presente;

// El orden de la lista es el orden de desbloqueo.
window.App.a1 = {
  id: "a1",
  title: "Nivel A1",
  topics: [pronombres, tobe, articulos, plurales, have, negativas, preguntas, presente],
};
})();
