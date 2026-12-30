"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "interrogativas",
  title: ["Palabras interrogativas", "Question words"],
  theory: [
    {"type": "h", "text": ["Las principales", "The main ones"]},
    {"type": "table", "rows": [[["Palabra", "Word"], ["Significa", "Meaning"]], [["What"], ["qué"]], [["Where"], ["dónde"]], [["Who"], ["quién"]], [["When"], ["cuándo"]], [["How"], ["cómo"]], [["Why"], ["por qué"]], [["How old"], ["cuántos años"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[What] is your name?~¿Cómo te llamas?~Where,Who
[Where] is my key?~¿Dónde está mi llave?~What,Who
[Who] is that man?~¿Quién es ese hombre?~Where,When
[When] is your birthday?~¿Cuándo es tu cumpleaños?~Who,Where
[How] are you today?~¿Cómo estás hoy?~What,Who
[Why] are you sad?~¿Por qué estás triste?~Who,When
How [old] are you?~¿Cuántos años tienes?~much,many
How [many] books do you have?~¿Cuántos libros tienes?~much,old
How [much] is this bag?~¿Cuánto cuesta este bolso?~many,old
[What] time is it?~¿Qué hora es?~Who,Why`,
});
})();
