"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_have = createTopic({
  id: "have",
  title: "Verbo TO HAVE: have, has",
  theory: [
    {"type": "h", "value": "¿Qué significa TO HAVE?"},
    {"type": "p", "value": "Significa TENER. En presente afirmativo tiene dos formas: have y has."},
    {"type": "table", "value": [["Sujeto", "Verbo", "Ejemplo", "Significado"], ["I", "have", "I have a book.", "Tengo un libro."], ["you", "have", "You have a phone.", "Tienes un teléfono."], ["we", "have", "We have a house.", "Tenemos una casa."], ["they", "have", "They have two cats.", "Ellos tienen dos gatos."], ["he", "has", "He has a car.", "Él tiene un carro."], ["she", "has", "She has a dog.", "Ella tiene un perro."], ["it", "has", "It has a screen.", "Tiene una pantalla."]]},
    {"type": "p", "value": "Truco: has va solo con he, she, it (o un nombre en singular que puedas reemplazar por ellos). Todo lo demás usa have."},
    {"type": "h", "value": "Ejemplos"},
    {"type": "h", "value": "¿Hay más formas? Sí (solo para que las conozcas)"},
    {"type": "table", "value": [["Forma", "Uso", "Ejemplo"], ["don't have / doesn't have", "negativa", "I don't have a car. She doesn't have a car."], ["Do you have...? / Does he have...?", "pregunta", "Do you have a pen? Does he have a dog?"], ["have got / has got", "igual que have, común en inglés británico", "I've got a dog. She's got a cat."], ["had", "pasado, para todos los sujetos", "I had a bike."], ["having", "forma continua (acciones como comer)", "I'm having lunch."]]},
    {"type": "tip", "value": "Después de doesn't y does se usa have, no has. Lo estudiarás en negaciones y preguntas."},
    {"type": "tip", "value": "La edad se dice con TO BE, no con have: I am 20 years old."},
    {"type": "tip", "value": "Tener hambre, sed, frío o sueño también va con TO BE: I am hungry."},
  ],
  examples: `
I have a computer.~Tengo una computadora.
You have a phone.~Tienes un teléfono.
He has a car.~Él tiene un carro.
She has a dog.~Ella tiene un perro.
It has a big screen.~Tiene una pantalla grande.
We have a house.~Tenemos una casa.
They have two cats.~Ellos tienen dos gatos.
My mother has a bag.~Mi madre tiene un bolso.
Tom has two books.~Tom tiene dos libros.
I have an idea.~Tengo una idea.
The school has a library.~La escuela tiene una biblioteca.
My parents have a garden.~Mis padres tienen un jardín.`,
  vocabulary: `
phone~teléfono
screen~pantalla
bag~bolso
ball~pelota
room~habitación
library~biblioteca
notebook~cuaderno
garden~jardín
bike~bicicleta
question~pregunta`,
  tasks: {
    fill: `
Completa: I ___ a book.~have
Completa: You ___ a phone.~have
Completa: He ___ a car.~has
Completa: She ___ a dog.~has
Completa: It ___ a big screen.~has
Completa: We ___ a teacher.~have
Completa: They ___ two cats.~have
Completa: My mother ___ a bag.~has
Completa: My parents ___ a house.~have
Completa: Tom ___ a computer.~has
Completa: Ana and Luis ___ a son.~have
Completa: The dog ___ a ball.~has
Completa: My sister and I ___ a room.~have
Completa: The school ___ a library.~has
Completa: The students ___ books.~have
Completa: My brother ___ an umbrella.~has
Completa: I ___ an idea.~have
Completa: Maria ___ a uniform.~has
Completa: You ___ a good friend.~have
Completa: The university ___ a hospital.~has
Elige: She (have/has) an apple.~has
Elige: We (have/has) an exam.~have
Elige: He (have/has) a horse.~has
Elige: I (have/has) two uncles.~have
Elige: They (have/has) a hotel.~have
Elige: My father (have/has) an office.~has
Elige: The girls (have/has) new bags.~have
Elige: The computer (have/has) a mouse.~has
Elige: You (have/has) a question.~have
Elige: Carlos (have/has) a bike.~has
Corrige: I has a car.~I have a car
Corrige: She have a cat.~She has a cat
Corrige: They has a house.~They have a house
Corrige: He have an egg.~He has an egg
Corrige: We has two books.~We have two books
Corrige: Maria have a phone.~Maria has a phone
Traduce: Yo tengo una computadora.~I have a computer
Traduce: Él tiene un hermano.~He has a brother
Traduce: Ella tiene dos gatos.~She has two cats
Traduce: Nosotros tenemos una casa.~We have a house
Traduce: Ellos tienen un perro.~They have a dog
Traduce: Tú tienes un libro.~You have a book
Traduce: Mi madre tiene un paraguas.~My mother has an umbrella|My mom has an umbrella
Traduce: La escuela tiene muchos estudiantes.~The school has many students
¿Qué forma se usa con he, she, it?~has
¿Qué forma se usa con I, you, we, they?~have
Tom is my friend. He ___ a dog.~has
I am a student. I ___ a notebook.~have
They are teachers. They ___ a class.~have
It is a house. It ___ a garden.~has`,
    truefalse: `
Con «he» se usa «has».~V~He has.
Con «I» se usa «has».~F~I have.
«Have» significa «tener».~V~I have a book.
Con «they» se usa «has».~F~They have.
«She have a cat» es correcto.~F~She has a cat.
Con «the school» se usa «has».~V~The school = it.
Con «my parents» se usa «have».~V~Es plural.
La edad se expresa con «have».~F~Se usa TO BE.
«Had» es el pasado.~V~Sirve para todos los sujetos.
Con «my sister and I» se usa «has».~F~Equivale a we: have.`,
    choice: `
I ___ a book.~have~has~haves
He ___ a car.~has~have~is
We ___ a teacher.~have~has~are
My dog ___ a ball.~has~have~are
They ___ two cats.~have~has~is
It ___ a big screen.~has~have~are
You ___ a question.~have~has~is
Ana and Luis ___ a son.~have~has~is
Maria ___ a uniform.~has~have~are
¿Cómo se dice «tengo una idea»?~I have an idea~I has an idea~I am an idea`,
    error: `
I *has* a car.~have
She *have* a cat.~has
They *has* a house.~have
He has *is* a dog.~sobra
We *has* two books.~have
My mother *have* a bag.~has
I *have* 20 years old.~am
Tom *have* a bike.~has
It has *a* apples.~sobra
You *has* a phone.~have`,
  },
});
})();
