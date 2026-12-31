"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-futuro",
  title: ["Going to y will", "Going to and will"],
  theory: [{"type": "h", "text": ["Going to y will", "Going to and will"]}, {"type": "p", "text": ["Going to: planes ya decididos (I am going to study). Will: decisiones del momento, promesas y predicciones (I will help you).", "Going to: decided plans. Will: quick decisions, promises and predictions."]}],
  sentences: `
I am [going] to study tomorrow.~Voy a estudiar mañana.~go,will
She [is] going to work on Monday.~Ella va a trabajar el lunes.~are,am
They are going [to] play football.~Ellos van a jugar fútbol.~for,at
We [are] going to buy a car.~Vamos a comprar un auto.~is,am
I [will] help you.~Te ayudaré.~going,am
It will [be] sunny tomorrow.~Mañana estará soleado.~is,was
He [won't] drive today.~Él no manejará hoy.~isn't,don't
[Will] you call me?~¿Me llamarás?~Do,Are
Are you going to [travel]?~¿Vas a viajar?~travels,traveled
I think she will [like] the house.~Creo que a ella le gustará la casa.~likes,liking`,
});
})();
