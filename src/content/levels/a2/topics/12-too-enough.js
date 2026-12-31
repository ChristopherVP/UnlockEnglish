"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-too-enough",
  title: ["Too y enough", "Too and enough"],
  theory: [{"type": "h", "text": ["Too y enough", "Too and enough"]}, {"type": "p", "text": ["too + adjetivo: demasiado. adjetivo + enough: lo suficiente. enough va antes del sustantivo.", "too + adjective; adjective + enough; enough + noun."]}],
  sentences: `
The coffee is [too] hot.~El café está demasiado caliente.~enough,much
He is [too] young to drive.~Es demasiado joven para manejar.~enough,many
She is old [enough] to work.~Tiene edad suficiente para trabajar.~too,much
I don't have [enough] money.~No tengo suficiente dinero.~too,many
This bag is [too] small.~Esta mochila es demasiado pequeña.~enough,much
The room is not big [enough].~La habitación no es lo bastante grande.~too,much
We have [enough] food.~Tenemos suficiente comida.~too,very
It is too cold [to] swim.~Hace demasiado frío para nadar.~for,at
There are too [many] people.~Hay demasiada gente.~much,enough
You drink too [much] coffee.~Tomas demasiado café.~many,enough`,
});
})();
