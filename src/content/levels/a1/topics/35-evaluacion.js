"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "evaluacion",
  title: ["Evaluación final A1", "A1 final test"],
  theory: [
    {"type": "h", "text": ["Lectura", "Reading"]},
    {"type": "p", "text": ["Hello! My name is Ana. I am twenty years old and I am from Ecuador. I study at university. I have one brother and one sister. I like reading, but I hate cooking. On Saturday I play in the park with my friends.", "Hello! My name is Ana. I am twenty years old and I am from Ecuador. I study at university. I have one brother and one sister. I like reading, but I hate cooking. On Saturday I play in the park with my friends."]},
    {"type": "h", "text": ["Para aprobar el A1", "To pass A1"]},
    {"type": "p", "text": ["Entiende frases lentas, preséntate, lee mensajes cortos y escribe de 40 a 60 palabras sobre ti.", "Understand slow phrases, introduce yourself, read short messages and write 40 to 60 words about yourself."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
My name is Ana and I [am] from Ecuador.~Me llamo Ana y soy de Ecuador.~is,are
I [have] one brother and one sister.~Tengo un hermano y una hermana.~has,am
I like [reading] but I hate cooking.~Me gusta leer pero odio cocinar.~read,reads
[On] Saturday I play in the park.~El sábado juego en el parque.~In,At
[Where] do you live?~¿Dónde vives?~Who,What
She [doesn't] speak Spanish.~Ella no habla español.~don't,isn't
There [are] five people in my family.~Hay cinco personas en mi familia.~is,am
[Can] you help me, please?~¿Puedes ayudarme, por favor?~Do,Are
I [usually] get up at seven.~Normalmente me levanto a las siete.~never,always
My house [is] next to the bank.~Mi casa está al lado del banco.~are,am
This is [my] mother and that is my father.~Esta es mi madre y ese es mi padre.~me,I
What is your [job]?~¿Cuál es tu trabajo?~old,time`,
});
})();
