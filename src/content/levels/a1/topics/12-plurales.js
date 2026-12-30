"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "plurales",
  title: ["Plurales y números de cosas", "Regular and irregular plurals"],
  theory: [
    {"type": "h", "text": ["Reglas", "Rules"]},
    {"type": "table", "rows": [[["Regla", "Rule"], ["Ejemplo", "Example"]], [["añade -s", "add -s"], ["book → books"]], [["s, ch, sh, x: -es"], ["box → boxes"]], [["consonante + y: -ies", "consonant + y: -ies"], ["city → cities"]], [["irregulares", "irregular"], ["man → men, child → children"]]]},
    {"type": "p", "text": ["No se usa a/an con plurales.", "Do not use a/an with plurals."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I have two [books].~Tengo dos libros.~book,bookes
There are three [boxes].~Hay tres cajas.~box,boxs
I see two [cities].~Veo dos ciudades.~city,citys
She has two [children].~Ella tiene dos niños.~child,childs
The two [men] are tall.~Los dos hombres son altos.~man,mans
The [women] are here.~Las mujeres están aquí.~woman,womans
My [feet] are cold.~Mis pies están fríos.~foot,foots
I have two [watches].~Tengo dos relojes.~watch,watchs
The [babies] are small.~Los bebés son pequeños.~baby,babys
We have four [keys].~Tenemos cuatro llaves.~key,keies
Five [people] are here.~Cinco personas están aquí.~person,persons
My [teeth] are white.~Mis dientes son blancos.~tooth,tooths`,
});
})();
