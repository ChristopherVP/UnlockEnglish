"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "prep-lugar",
  title: ["Preposiciones de lugar", "Prepositions of place"],
  theory: [
    {"type": "h", "text": ["Dónde está", "Where it is"]},
    {"type": "table", "rows": [[["Inglés", "English"], ["Español", "Spanish"]], [["in"], ["dentro de"]], [["on"], ["sobre"]], [["under"], ["debajo de"]], [["next to"], ["al lado de"]], [["behind"], ["detrás de"]], [["in front of"], ["delante de"]], [["between"], ["entre"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
The key is [in] the box.~La llave está dentro de la caja.~on,under
The book is [on] the table.~El libro está sobre la mesa.~in,under
The cat is [under] the bed.~El gato está debajo de la cama.~on,in
The chair is [next] to the door.~La silla está al lado de la puerta.~under,in
The dog is [behind] the sofa.~El perro está detrás del sofá.~between,on
The car is in [front] of the house.~El carro está delante de la casa.~next,under
The bag is [between] the chairs.~El bolso está entre las sillas.~behind,under
The phone is [on] the bed.~El teléfono está sobre la cama.~under,behind
My shoes are [under] the chair.~Mis zapatos están debajo de la silla.~on,between
The milk is [in] the kitchen.~La leche está en la cocina.~under,between`,
});
})();
