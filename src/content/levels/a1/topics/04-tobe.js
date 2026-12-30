"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "tobe",
  title: ["Verbo TO BE: afirmativo", "Verb TO BE: affirmative"],
  theory: [
    {"type": "h", "text": ["Ser o estar", "To be"]},
    {"type": "p", "text": ["En presente tiene tres formas: am, is, are.", "In the present it has three forms: am, is, are."]},
    {"type": "table", "rows": [[["Sujeto", "Subject"], ["Verbo", "Verb"], ["Ejemplo", "Example"]], [["I"], ["am"], ["I am happy."]], [["he, she, it"], ["is"], ["She is a doctor."]], [["you, we, they"], ["are"], ["They are at home."]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [am] happy.~Estoy feliz.~is,are
You [are] very kind.~Eres muy amable.~am,is
He [is] my brother.~Él es mi hermano.~am,are
She [is] a doctor.~Ella es doctora.~am,are
It [is] cold.~Hace frío.~am,are
We [are] at school.~Estamos en la escuela.~am,is
They [are] at home.~Ellos están en casa.~am,is
I [am] from Ecuador.~Soy de Ecuador.~is,are
My teacher [is] nice.~Mi profesor es simpático.~am,are
The dogs [are] big.~Los perros son grandes.~am,is
My parents [are] here.~Mis padres están aquí.~am,is
The house [is] new.~La casa es nueva.~am,are`,
});
})();
