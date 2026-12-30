"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "negativas",
  title: ["TO BE: negativo", "TO BE: negative"],
  theory: [
    {"type": "h", "text": ["Negaciones", "Negatives"]},
    {"type": "p", "text": ["Se añade not después de am, is o are.", "Add not after am, is or are."]},
    {"type": "table", "rows": [[["Sujeto", "Subject"], ["Completa", "Full form"], ["Contracción", "Contraction"]], [["I"], ["am not"], ["I'm not"]], [["he, she, it"], ["is not"], ["isn't"]], [["you, we, they"], ["are not"], ["aren't"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I am [not] a teacher.~No soy profesor.~no,don't
He [isn't] tall.~Él no es alto.~aren't,don't
She [isn't] happy.~Ella no está feliz.~aren't,am
They [aren't] at home.~Ellos no están en casa.~isn't,don't
We [aren't] ready.~No estamos listos.~isn't,am
It [isn't] cold.~No hace frío.~aren't,don't
You [aren't] late.~No llegas tarde.~isn't,am
I'm [not] tired.~No estoy cansado.~no,don't
The book [isn't] old.~El libro no es viejo.~aren't,am
My parents [aren't] here.~Mis padres no están aquí.~isn't,am
He is [not] my brother.~Él no es mi hermano.~no,don't
We are [not] students.~No somos estudiantes.~no,don't`,
});
})();
