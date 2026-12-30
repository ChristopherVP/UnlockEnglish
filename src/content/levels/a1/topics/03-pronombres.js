"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "pronombres",
  title: ["Pronombres personales", "Personal pronouns"],
  theory: [
    {"type": "h", "text": ["¿Qué es un pronombre?", "What is a pronoun?"]},
    {"type": "p", "text": ["Reemplaza al nombre para no repetirlo. En inglés el sujeto es obligatorio.", "It replaces a noun to avoid repeating it. English always needs a subject."]},
    {"type": "table", "rows": [[["Pronombre", "Pronoun"], ["Significado", "Meaning"], ["Se usa para", "Used for"]], [["I"], ["yo"], ["uno mismo", "yourself"]], [["you"], ["tú, usted, ustedes"], ["con quien hablas", "the listener"]], [["he"], ["él"], ["hombre o niño", "a man or boy"]], [["she"], ["ella"], ["mujer o niña", "a woman or girl"]], [["it"], ["eso, ello"], ["cosas y animales", "things and animals"]], [["we"], ["nosotros"], ["grupo que te incluye", "a group including you"]], [["they"], ["ellos, ellas"], ["grupo que no te incluye", "a group without you"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[I] am a student.~Yo soy estudiante.~He,They
[You] are my friend.~Tú eres mi amigo.~I,It
Tom: [he] is tall.~Tom: él es alto.~she,it
Maria: [she] is happy.~María: ella está feliz.~he,it
The computer: [it] is new.~La computadora: es nueva.~he,she
My sister and I: [we] are ready.~Mi hermana y yo: estamos listos.~they,you
Ana and Luis: [they] are here.~Ana y Luis: ellos están aquí.~we,it
My father: [he] is kind.~Mi padre: él es amable.~she,they
My mother: [she] is a teacher.~Mi madre: ella es profesora.~he,it
The books: [they] are old.~Los libros: son viejos.~it,we
The dog: [it] is small.~El perro: es pequeño.~we,they
You and Tom: [you] are friends.~Tú y Tom: ustedes son amigos.~they,we`,
});
})();
