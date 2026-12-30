"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "numeros",
  title: ["Números y precios", "Numbers and prices"],
  theory: [
    {"type": "h", "text": ["Números", "Numbers"]},
    {"type": "table", "rows": [[["0-10"], ["zero, one, two, three, four, five, six, seven, eight, nine, ten"]], [["11-19"], ["eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen"]], [["20-100"], ["twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred"]]]},
    {"type": "p", "text": ["Los compuestos llevan guion: twenty-one.", "Compound numbers use a hyphen: twenty-one."]},
    {"type": "h", "text": ["Precios y edad", "Prices and age"]},
    {"type": "p", "text": ["How much is it? (¿cuánto cuesta?). La edad se dice con TO BE: I am twenty.", "How much is it? Age uses TO BE: I am twenty."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I am [twenty] years old.~Tengo veinte años.~twelve,two
I have [two] brothers.~Tengo dos hermanos.~twelve,twenty
It is [five] dollars.~Cuesta cinco dólares.~four,nine
The book is [ten] dollars.~El libro cuesta diez dólares.~two,one
We have [three] dogs.~Tenemos tres perros.~thirteen,thirty
She is [thirteen].~Ella tiene trece años.~thirty,three
My father is [forty].~Mi padre tiene cuarenta años.~fourteen,four
There are [seven] days in a week.~Hay siete días en una semana.~six,seventeen
There are [twelve] months in a year.~Hay doce meses en un año.~twenty,two
How [much] is it?~¿Cuánto cuesta?~many,old
It is one [hundred] dollars.~Cuesta cien dólares.~thousand,ten
I have [eleven] books.~Tengo once libros.~seven,one`,
});
})();
