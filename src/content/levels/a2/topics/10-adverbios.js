"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-adverbios",
  title: ["Adverbios de frecuencia y modo", "Adverbs of frequency and manner"],
  theory: [{"type": "h", "text": ["Adverbios de frecuencia y modo", "Adverbs of frequency and manner"]}, {"type": "p", "text": ["Frecuencia va antes del verbo (I always study). Modo suele terminar en -ly.", "Frequency goes before the verb. Manner often ends in -ly."]}],
  sentences: `
I [always] study at night.~Siempre estudio en la noche.~never,sometimes
She [never] drinks coffee.~Ella nunca toma café.~always,usually
We [usually] walk to school.~Normalmente caminamos a la escuela.~never,always
He [sometimes] plays football.~Él a veces juega fútbol.~always,never
They speak [slowly].~Ellos hablan despacio.~slow,slower
She sings [well].~Ella canta bien.~good,better
He drives [carefully].~Él maneja con cuidado.~careful,care
I [often] read books.~A menudo leo libros.~never,slowly
Please speak [quickly].~Por favor habla rápido.~quick,quicker
I am [never] late.~Nunca llego tarde.~ever,not`,
});
})();
