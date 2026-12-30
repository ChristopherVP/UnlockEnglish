"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "posesivos",
  title: ["Adjetivos posesivos y 's", "Possessive adjectives and 's"],
  theory: [
    {"type": "h", "text": ["Posesivos", "Possessives"]},
    {"type": "table", "rows": [[["Pronombre", "Pronoun"], ["Posesivo", "Possessive"]], [["I"], ["my"]], [["you"], ["your"]], [["he"], ["his"]], [["she"], ["her"]], [["it"], ["its"]], [["we"], ["our"]], [["they"], ["their"]]]},
    {"type": "h", "text": ["Posesivo con 's", "Possessive 's"]},
    {"type": "p", "text": ["Indica dueño: Tom's car = el carro de Tom.", "It shows the owner: Tom's car."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I have a dog. [My] dog is big.~Tengo un perro. Mi perro es grande.~Your,His
He is Tom. [His] car is red.~Él es Tom. Su carro es rojo.~Her,My
She is Ana. [Her] house is new.~Ella es Ana. Su casa es nueva.~His,Its
We are students. [Our] school is big.~Somos estudiantes. Nuestra escuela es grande.~Their,Your
They are here. [Their] books are old.~Ellos están aquí. Sus libros son viejos.~Our,His
What is [your] name?~¿Cuál es tu nombre?~you,he
The cat drinks [its] milk.~El gato toma su leche.~his,their
This is [Tom's] car.~Este es el carro de Tom.~Tom,Toms
It is my [mother's] bag.~Es el bolso de mi madre.~mother,mothers
[My] name is Chris.~Mi nombre es Chris.~I,Me`,
});
})();
