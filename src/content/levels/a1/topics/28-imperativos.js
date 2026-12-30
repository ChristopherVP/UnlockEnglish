"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "imperativos",
  title: ["Imperativos", "Imperatives"],
  theory: [
    {"type": "h", "text": ["Órdenes e instrucciones", "Orders and instructions"]},
    {"type": "p", "text": ["Se usa el verbo solo: Open the door. Negativo: Don't open it. Con please suena amable.", "Use the base verb: Open the door. Negative: Don't open it. Add please to be polite."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[Open] your book, please.~Abre tu libro, por favor.~Close,Sleep
[Close] the window.~Cierra la ventana.~Open,Eat
[Sit] down, please.~Siéntate, por favor.~Stand,Run
[Stand] up.~Ponte de pie.~Sit,Sleep
[Listen] to the teacher.~Escucha al profesor.~Eat,Drink
[Read] the text.~Lee el texto.~Drink,Sleep
[Write] your name.~Escribe tu nombre.~Eat,Sleep
[Don't] run here.~No corras aquí.~Doesn't,Isn't
[Repeat] the word, please.~Repite la palabra, por favor.~Close,Drink
[Look] at the board.~Mira la pizarra.~Listen,Write`,
});
})();
