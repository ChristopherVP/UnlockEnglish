"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "objetos",
  title: ["Objetos y tecnología", "Everyday objects and technology"],
  theory: [
    {"type": "h", "text": ["En clase y en casa", "At school and home"]},
    {"type": "p", "text": ["pen, pencil, notebook, bag, key, watch, umbrella, glasses.", "pen, pencil, notebook, bag, key, watch, umbrella, glasses."]},
    {"type": "h", "text": ["Tecnología", "Technology"]},
    {"type": "p", "text": ["phone, computer, laptop, mouse, keyboard, screen, charger.", "phone, computer, laptop, mouse, keyboard, screen, charger."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
This is my [phone].~Este es mi teléfono.~pen,key
I have a new [laptop].~Tengo una laptop nueva.~pencil,umbrella
The [screen] is big.~La pantalla es grande.~key,mouse
My [keyboard] is black.~Mi teclado es negro.~watch,bag
The [mouse] is small.~El ratón es pequeño.~screen,door
I need my [charger].~Necesito mi cargador.~glasses,notebook
Her [glasses] are new.~Sus lentes son nuevos.~keys,books
I write with a [pencil].~Escribo con un lápiz.~phone,key
The [key] is in my bag.~La llave está en mi bolso.~car,house
My [notebook] is blue.~Mi cuaderno es azul.~computer,umbrella`,
});
})();
