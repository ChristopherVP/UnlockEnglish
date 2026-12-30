"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "have",
  title: ["Have / has", "Have / has"],
  theory: [
    {"type": "h", "text": ["Tener", "To have"]},
    {"type": "table", "rows": [[["Sujeto", "Subject"], ["Verbo", "Verb"]], [["I, you, we, they"], ["have"]], [["he, she, it"], ["has"]]]},
    {"type": "p", "text": ["Negativa: don't/doesn't have. Pregunta: Do you have...?", "Negative: don't/doesn't have. Question: Do you have...?"]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [have] a book.~Tengo un libro.~has,am
You [have] a pen.~Tienes un bolígrafo.~has,is
He [has] a car.~Él tiene un carro.~have,is
She [has] a dog.~Ella tiene un perro.~have,is
It [has] a big door.~Tiene una puerta grande.~have,are
We [have] a teacher.~Tenemos un profesor.~has,is
They [have] two cats.~Ellos tienen dos gatos.~has,is
My mother [has] a bag.~Mi madre tiene un bolso.~have,are
My parents [have] a house.~Mis padres tienen una casa.~has,is
Tom [has] blue eyes.~Tom tiene ojos azules.~have,are`,
});
})();
