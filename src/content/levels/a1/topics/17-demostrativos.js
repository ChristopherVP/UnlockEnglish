"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "demostrativos",
  title: ["This, that, these, those", "This, that, these, those"],
  theory: [
    {"type": "h", "text": ["Demostrativos", "Demonstratives"]},
    {"type": "table", "rows": [[[""], ["Cerca", "Near"], ["Lejos", "Far"]], [["Singular"], ["this"], ["that"]], [["Plural"], ["these"], ["those"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[This] is my book (here).~Este es mi libro (aquí).~These,Those
[That] is your car (there).~Ese es tu carro (allá).~These,Those
[These] are my keys (here).~Estas son mis llaves (aquí).~This,That
[Those] are our dogs (there).~Esos son nuestros perros (allá).~This,That
[This] pen is blue (here).~Este bolígrafo es azul (aquí).~These,Those
[That] house is big (there).~Esa casa es grande (allá).~Those,These
[These] apples are red (here).~Estas manzanas son rojas (aquí).~This,That
[Those] men are tall (there).~Esos hombres son altos (allá).~This,That
What is [this]?~¿Qué es esto?~these,those
Who are [those] people?~¿Quiénes son esas personas?~that,this`,
});
})();
