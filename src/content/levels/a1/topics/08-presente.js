"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_presente = createTopic({
  id: "presente",
  title: "Presente simple",
  theory: [
    {"type": "h", "value": "Presente simple"},
    {"type": "p", "value": "Se usa para rutinas, hábitos y hechos."},
    {"type": "table", "value": [["Sujeto", "Afirmativa", "Negativa", "Pregunta"], ["I, you, we, they", "I work", "I don't work", "Do you work?"], ["he, she, it", "He works", "He doesn't work", "Does he work?"]]},
    {"type": "h", "value": "Tercera persona (he, she, it)"},
    {"type": "table", "value": [["Regla", "Ejemplo"], ["Añade -s", "work → works"], ["ch, sh, s, x, o: -es", "watch → watches, go → goes"], ["consonante + y: -ies", "study → studies"], ["Irregular", "have → has"]]},
    {"type": "tip", "value": "Después de does o doesn't el verbo va sin -s."},
  ],
  examples: `
I work.~Yo trabajo.
You study English.~Tú estudias inglés.
He works in a hotel.~Él trabaja en un hotel.
She studies at school.~Ella estudia en la escuela.
It eats a lot.~Come mucho.
We play football.~Jugamos fútbol.
They play in the garden.~Ellos juegan en el jardín.
I read a book.~Leo un libro.
She watches TV.~Ella mira televisión.
My father goes to work.~Mi padre va al trabajo.
I don't like coffee.~No me gusta el café.
Do you speak English?~¿Hablas inglés?`,
  vocabulary: `
work~trabajar
study~estudiar
play~jugar
read~leer
write~escribir
eat~comer
drink~beber
live~vivir
speak~hablar
like~gustar`,
  tasks: {
    fill: `
I ___ English. (study)~study
She ___ English. (study)~studies
He ___ in a hotel. (work)~works
They ___ football. (play)~play
My father ___ to work. (go)~goes
She ___ TV. (watch)~watches
I ___ like coffee. (contracción negativa)~don't
He ___ like coffee. (contracción negativa)~doesn't
___ you speak English?~Do
___ she live here?~Does
Traduce: Nosotros jugamos.~We play
Traduce: Él lee un libro.~He reads a book`,
    truefalse: `
Con «he, she, it» el verbo lleva «-s».~V~He works.
Se dice «I works».~F~I work.
El presente de «study» con «she» es «studies».~V~y → ies.
Se dice «He goes».~V~go → goes.
La negación con «I» usa «doesn't».~F~I don't.
Las preguntas con «she» usan «does».~V~Does she...?
Después de «does» el verbo lleva «-s».~F~Does she work?
Con «they» el verbo no lleva «-s».~V~They play.
El presente simple expresa rutinas.~V~Hábitos y hechos.
«Watch» con «he» es «watchs».~F~watches.`,
    choice: `
I ___ English.~study~studies~studys
She ___ English.~studies~study~studys
He ___ in a hotel.~works~work~working
They ___ football.~play~plays~playes
My father ___ to work.~goes~go~gos
She ___ TV.~watches~watchs~watch
I ___ like coffee. (negativo)~don't~doesn't~not
He ___ like coffee. (negativo)~doesn't~don't~isn't
___ you speak English?~Do~Does~Are
___ she live here?~Does~Do~Is`,
    error: `
I *works* in a school.~work
She *study* English.~studies
He *don't* like coffee.~doesn't
They *plays* football.~play
*Do* she speak English?~Does
Does he *works* here?~work
My mother *go* to work.~goes
We *are* play football.~sobra
She doesn't *likes* coffee.~like
*Does* you live here?~Do`,
  },
});
})();
