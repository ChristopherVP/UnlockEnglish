"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "presente-neg",
  title: ["Present Simple: negativo y preguntas", "Present Simple: negative and questions"],
  theory: [
    {"type": "h", "text": ["Negativo", "Negative"]},
    {"type": "p", "text": ["I, you, we, they: don't + verbo. He, she, it: doesn't + verbo sin -s.", "I, you, we, they: don't + verb. He, she, it: doesn't + verb without -s."]},
    {"type": "h", "text": ["Preguntas", "Questions"]},
    {"type": "p", "text": ["Do you work? / Does she work? Respuestas: Yes, I do. / No, she doesn't.", "Do you work? / Does she work? Answers: Yes, I do. / No, she doesn't."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [don't] eat meat.~No como carne.~doesn't,isn't
He [doesn't] drink coffee.~Él no toma café.~don't,isn't
We [don't] live in Spain.~No vivimos en España.~doesn't,aren't
She doesn't [work] on Sunday.~Ella no trabaja el domingo.~works,working
[Do] you speak English?~¿Hablas inglés?~Does,Are
[Does] she live here?~¿Ella vive aquí?~Do,Is
Does he [study] math?~¿Él estudia matemáticas?~studies,studying
Yes, I [do].~Sí (respuesta a Do you...?).~does,am
No, he [doesn't].~No (respuesta a Does he...?).~don't,isn't
Where [do] they work?~¿Dónde trabajan ellos?~does,are`,
});
})();
