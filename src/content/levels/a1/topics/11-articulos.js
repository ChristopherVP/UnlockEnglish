"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "articulos",
  title: ["Artículos a, an, the", "Articles a, an, the"],
  theory: [
    {"type": "h", "text": ["a / an"]},
    {"type": "p", "text": ["Significan un/una. Depende del SONIDO: a book, an apple, a university, an hour.", "They mean one. It depends on the SOUND: a book, an apple, a university, an hour."]},
    {"type": "p", "text": ["La h pronunciada lleva a (a house); la h muda lleva an (an hour, an honest man).", "A pronounced h takes a (a house); a silent h takes an (an hour, an honest man)."]},
    {"type": "h", "text": ["the"]},
    {"type": "p", "text": ["Significa el, la, los, las. Se usa para algo específico o ya mencionado.", "Use the for something specific or already mentioned."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
It is [an] apple.~Es una manzana.~a,the
It is [a] university.~Es una universidad.~an,two
It is [an] hour.~Es una hora.~a,two
It is [a] house.~Es una casa.~an,two
I need [an] umbrella.~Necesito un paraguas.~a,two
She is [an] engineer.~Ella es ingeniera.~a,the
He is [a] student.~Él es estudiante.~an,two
He is [an] honest man.~Él es un hombre honesto.~a,two
I see [a] dog. The dog is big.~Veo un perro. El perro es grande.~an,two
[The] sun is hot.~El sol está caliente.~A,An
Open [the] door, please.~Abre la puerta, por favor.~a,an
It is [an] egg.~Es un huevo.~a,two`,
});
})();
