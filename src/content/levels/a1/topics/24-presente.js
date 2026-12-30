"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "presente",
  title: ["Present Simple: afirmativo", "Present Simple: affirmative"],
  theory: [
    {"type": "h", "text": ["Rutinas y hechos", "Routines and facts"]},
    {"type": "table", "rows": [[["Sujeto", "Subject"], ["Ejemplo", "Example"]], [["I, you, we, they"], ["I work"]], [["he, she, it"], ["He works"]]]},
    {"type": "h", "text": ["Tercera persona con -s", "Third person -s"]},
    {"type": "table", "rows": [[["Regla", "Rule"], ["Ejemplo", "Example"]], [["-s"], ["works, reads"]], [["-es (ch, sh, o)"], ["watches, goes"]], [["-ies"], ["studies"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [work] in a hospital.~Trabajo en un hospital.~works,working
You [study] English.~Estudias inglés.~studies,studying
He [works] in a restaurant.~Él trabaja en un restaurante.~work,working
She [studies] at university.~Ella estudia en la universidad.~study,studys
We [play] in the garden.~Jugamos en el jardín.~plays,playing
They [live] in Ecuador.~Ellos viven en Ecuador.~lives,living
My father [goes] to work.~Mi padre va al trabajo.~go,gos
My mother [watches] TV.~Mi madre mira televisión.~watch,watchs
Tom [reads] books.~Tom lee libros.~read,reading
The cat [drinks] milk.~El gato toma leche.~drink,drinking
I [eat] apples.~Como manzanas.~eats,eating
She [writes] in her notebook.~Ella escribe en su cuaderno.~write,writing`,
});
})();
