"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "can",
  title: ["Can / can't", "Can / can't"],
  theory: [
    {"type": "h", "text": ["Poder y saber hacer", "Ability"]},
    {"type": "p", "text": ["can + verbo sin to, igual para todos. Negativo: can't. Pregunta: Can you...?", "can + base verb, same for everyone. Negative: can't. Question: Can you...?"]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [can] swim.~Sé nadar.~can't,am
She [can't] drive.~Ella no sabe manejar.~can,isn't
He can [cook].~Él sabe cocinar.~cooks,cooking
[Can] you dance?~¿Sabes bailar?~Do,Are
Yes, I [can].~Sí, puedo.~do,am
No, I [can't].~No, no puedo.~don't,not
We can [speak] English.~Podemos hablar inglés.~speaks,speaking
Birds can [fly].~Las aves pueden volar.~swim,drive
Fish can [swim].~Los peces pueden nadar.~fly,drive
The baby can't [walk].~El bebé no puede caminar.~walks,walking`,
});
})();
