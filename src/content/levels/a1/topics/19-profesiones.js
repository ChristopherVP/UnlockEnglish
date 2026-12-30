"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "profesiones",
  title: ["Profesiones y estudios", "Jobs and studies"],
  theory: [
    {"type": "h", "text": ["Profesiones", "Jobs"]},
    {"type": "p", "text": ["Se usan con a/an: I am an engineer. Para preguntar: What is your job?", "Use a/an: I am an engineer. Ask: What is your job?"]},
    {"type": "h", "text": ["Estudios", "Studies"]},
    {"type": "p", "text": ["I study systems engineering at university. Math, English and science are subjects.", "I study systems engineering at university. Math, English and science are subjects."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I am an [engineer].~Soy ingeniero.~nurse,student
She is a [nurse].~Ella es enfermera.~driver,cook
He is a [doctor] in a hospital.~Él es doctor en un hospital.~cook,driver
My aunt is a [cook].~Mi tía es cocinera.~nurse,police
He is a bus [driver].~Él es conductor de bus.~doctor,waiter
The [waiter] is in the restaurant.~El mesero está en el restaurante.~nurse,lawyer
My father is a [lawyer].~Mi padre es abogado.~waiter,driver
I [study] at university.~Estudio en la universidad.~work,read
She studies [math].~Ella estudia matemáticas.~science,history
My [job] is nice.~Mi trabajo es agradable.~name,house`,
});
})();
