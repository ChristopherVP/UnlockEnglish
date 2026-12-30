"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "preguntas",
  title: ["TO BE: preguntas y respuestas cortas", "TO BE: questions and short answers"],
  theory: [
    {"type": "h", "text": ["Preguntas", "Questions"]},
    {"type": "p", "text": ["El verbo pasa delante del sujeto: You are happy → Are you happy?", "The verb goes before the subject: You are happy → Are you happy?"]},
    {"type": "table", "rows": [[["Pregunta", "Question"], ["Respuesta corta", "Short answer"]], [["Are you ready?"], ["Yes, I am. / No, I'm not."]], [["Is she here?"], ["Yes, she is. / No, she isn't."]], [["Are they late?"], ["Yes, they are. / No, they aren't."]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[Are] you a student?~¿Eres estudiante?~Is,Am
[Is] he your brother?~¿Él es tu hermano?~Are,Am
[Is] she happy?~¿Ella está feliz?~Are,Am
[Are] they at home?~¿Están en casa?~Is,Am
[Am] I late?~¿Llego tarde?~Is,Are
[Is] it a dog?~¿Es un perro?~Are,Am
[Are] we ready?~¿Estamos listos?~Is,Am
Yes, I [am].~Sí, lo soy.~is,are
No, she [isn't].~No, ella no.~aren't,don't
Yes, they [are].~Sí, ellos sí.~is,am
No, he [isn't].~No, él no.~aren't,not
No, we [aren't].~No, nosotros no.~isn't,not`,
});
})();
