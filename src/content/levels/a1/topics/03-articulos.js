"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_articulos = createTopic({
  id: "articulos",
  title: "Artículos A y AN",
  theory: [
    {"type": "h", "value": "¿Qué son a y an?"},
    {"type": "p", "value": "Significan un o una. Se usan solo con sustantivos contables en singular."},
    {"type": "table", "value": [["Artículo", "Cuándo", "Ejemplos"], ["a", "antes de SONIDO consonántico", "a book, a car, a house"], ["an", "antes de SONIDO vocálico", "an apple, an egg, an hour"]]},
    {"type": "p", "value": "La regla depende del sonido con el que empieza la palabra siguiente, no de la letra escrita."},
    {"type": "h", "value": "Tu duda 1: ¿a university no sería an university?"},
    {"type": "p", "value": "No. Lo correcto es a university. Aunque se escribe con u, se pronuncia «yu-ni-vér-si-ti»: empieza con el sonido /y/, que funciona como consonante. Lo mismo pasa con uniform, useful y European."},
    {"type": "table", "value": [["La u suena", "Artículo", "Ejemplos"], ["«yu» (como consonante)", "a", "a university, a uniform, a useful book"], ["«a» (vocal)", "an", "an umbrella, an uncle"]]},
    {"type": "h", "value": "Tu duda 2: ¿hay una regla para la h?"},
    {"type": "p", "value": "Sí, es la misma regla del sonido. Si la h se pronuncia (suena como una j suave), se usa a. Si la h es muda, se usa an."},
    {"type": "table", "value": [["Tipo de h", "Artículo", "Palabras"], ["Se pronuncia (lo más común)", "a", "a house, a hotel, a horse, a hospital, a hat"], ["Muda (son pocas: memorízalas)", "an", "an hour, an honest person, an honor, an heir"]]},
    {"type": "h", "value": "Otros casos especiales"},
    {"type": "table", "value": [["Caso", "Artículo", "Ejemplo"], ["eu suena «yu»", "a", "a European country"], ["one suena «uán»", "a", "a one-way street"], ["Hay un adjetivo antes: manda el adjetivo", "según su sonido", "an old book, a European student"], ["Siglas: según cómo se lee la letra", "según su sonido", "an MP3 (se lee «em»), a USB (se lee «yu»)"]]},
    {"type": "h", "value": "Ejemplos"},
    {"type": "tip", "value": "No uses a / an con plurales: books, no a books."},
  ],
  examples: `
A book.~Un libro.
An apple.~Una manzana.
A car.~Un carro.
An egg.~Un huevo.
A house.~Una casa.
An hour.~Una hora.
A university.~Una universidad.
An umbrella.~Un paraguas.
I am a student.~Soy estudiante.
She is an engineer.~Ella es ingeniera.
He is an honest man.~Él es un hombre honesto.
It is a useful book.~Es un libro útil.`,
  vocabulary: `
apple~manzana
egg~huevo
orange~naranja
umbrella~paraguas
engineer~ingeniero
artist~artista
hour~hora
hotel~hotel
airplane~avión
uniform~uniforme`,
  tasks: {
    fill: `
___ apple~an
___ book~a
___ engineer~an
___ computer~a
___ orange~an
___ teacher~a
___ umbrella~an
___ house~a
___ egg~an
___ car~a
___ university~a
___ uniform~a
___ hour~an
___ honest person~an
___ hotel~a
___ hospital~a
___ horse~a
___ uncle~an
___ European country~a
___ airplane~an
I am ___ student.~a
She is ___ engineer.~an
He has ___ phone.~a
It is ___ animal.~an
This is ___ idea.~an
That is ___ school.~a
He eats ___ apple.~an
She has ___ bag.~a
I see ___ elephant.~an
We have ___ teacher.~a
___ hour is 60 minutes.~an
He is ___ honest man.~an
This is ___ uniform.~a
She lives in ___ apartment.~an
It is ___ useful book.~a
Elige: a/an university.~a
Elige: a/an umbrella.~an
Elige: a/an house.~a
Elige: a/an hour.~an
Elige: a/an orange.~an
Elige: a/an computer.~a
Corrige: an university.~a university
Corrige: a apple.~an apple
Corrige: an house.~a house
Corrige: a engineer.~an engineer
Completa: She is ___ doctor.~a
Completa: He is ___ artist.~an
Completa: I need ___ umbrella.~an
Completa: It is ___ old book.~an
Completa: He is ___ European student.~a`,
    truefalse: `
«An» va antes de un sonido vocálico.~V~Manda el sonido.
Se dice «an university».~F~University suena «yu»: a university.
Se dice «an hour».~V~La h es muda.
Se dice «an house».~F~La h se pronuncia: a house.
«A» y «an» se usan con plurales.~F~Solo con singulares.
Se dice «a European country».~V~Suena «yu».
Se dice «a apple».~F~An apple.
Se dice «an old book».~V~Manda el adjetivo old.
La regla depende solo de la primera letra.~F~Depende del sonido.
Se dice «a horse».~V~La h se pronuncia.`,
    choice: `
___ apple~an~a
___ university~a~an
___ hour~an~a
___ house~a~an
___ umbrella~an~a
___ computer~a~an
___ honest person~an~a
___ uniform~a~an
___ engineer~an~a
___ hotel~a~an`,
    error: `
It is *a* apple.~an
This is *an* university.~a
I need *a* umbrella.~an
He has *an* house.~a
She is *a* engineer.~an
Wait *a* hour.~an
I am *an* student.~a
It is *a* old book.~an
They are *a* students.~sobra
This is *an* uniform.~a`,
  },
});
})();
