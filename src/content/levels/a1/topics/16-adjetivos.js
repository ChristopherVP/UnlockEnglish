"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "adjetivos",
  title: ["Adjetivos, colores y rasgos", "Adjectives, colors and appearance"],
  theory: [
    {"type": "h", "text": ["Orden", "Order"]},
    {"type": "p", "text": ["El adjetivo va antes del sustantivo y no tiene plural: two red cars.", "Adjectives go before nouns and have no plural: two red cars."]},
    {"type": "h", "text": ["Colores", "Colors"]},
    {"type": "p", "text": ["red, blue, green, yellow, black, white, brown.", "red, blue, green, yellow, black, white, brown."]},
    {"type": "h", "text": ["Rasgos físicos", "Appearance"]},
    {"type": "p", "text": ["tall, short, young, old, thin, strong. long hair, blue eyes.", "tall, short, young, old, thin, strong. long hair, blue eyes."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
The apple is [red].~La manzana es roja.~blue,black
The sky is [blue].~El cielo es azul.~green,brown
The grass is [green].~El césped es verde.~red,white
The sun is [yellow].~El sol es amarillo.~black,blue
My bag is [black].~Mi bolso es negro.~white,yellow
Her teeth are [white].~Sus dientes son blancos.~black,green
He has [brown] eyes.~Él tiene ojos cafés.~blue,green
She has [long] hair.~Ella tiene el cabello largo.~short,tall
My brother is [short].~Mi hermano es bajo.~tall,old
My sister is [young].~Mi hermana es joven.~old,big
It is a [small] house.~Es una casa pequeña.~big,new
He is [strong].~Él es fuerte.~thin,young`,
});
})();
