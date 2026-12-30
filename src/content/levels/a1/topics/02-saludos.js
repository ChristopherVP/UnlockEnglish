"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "saludos",
  title: ["Saludos y cortesía", "Greetings and politeness"],
  theory: [
    {"type": "h", "text": ["Saludos", "Greetings"]},
    {"type": "table", "rows": [[["Inglés", "English"], ["Uso", "Use"]], [["Hello / Hi"], ["saludar a cualquier hora", "any time"]], [["Good morning"], ["por la mañana", "in the morning"]], [["Good afternoon"], ["por la tarde", "in the afternoon"]], [["Good evening"], ["al llegar de noche", "arriving at night"]], [["Good night"], ["al despedirse para dormir", "going to bed"]]]},
    {"type": "h", "text": ["Cortesía", "Politeness"]},
    {"type": "p", "text": ["Please (por favor), thank you (gracias), you're welcome (de nada), excuse me (disculpe), sorry (lo siento).", "Please, thank you, you're welcome, excuse me and sorry are essential."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
Good [morning], teacher.~Buenos días, profesor.~night,book
Good [afternoon], Ana.~Buenas tardes, Ana.~apple,cat
Good [night], mom.~Buenas noches (a dormir), mamá.~morning,car
[Hello], my name is Tom.~Hola, me llamo Tom.~Goodbye,Sorry
[Goodbye], see you tomorrow.~Adiós, nos vemos mañana.~Hello,Please
How [are] you?~¿Cómo estás?~am,is
I am fine, [thank] you.~Estoy bien, gracias.~sorry,please
Nice to [meet] you.~Mucho gusto.~eat,read
A coffee, [please].~Un café, por favor.~thank,hello
[Excuse] me, teacher.~Disculpe, profesor.~Thank,Good
I am [sorry].~Lo siento.~welcome,please
You are [welcome].~De nada.~sorry,hello`,
});
})();
