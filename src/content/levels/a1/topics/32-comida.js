"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "comida",
  title: ["Comida, bebidas, contables e incontables", "Food, drinks, countable and uncountable"],
  theory: [
    {"type": "h", "text": ["Contables e incontables", "Countable and uncountable"]},
    {"type": "p", "text": ["Contables se cuentan: one egg, two eggs. Incontables no: water, milk, rice, bread.", "Countable: one egg, two eggs. Uncountable: water, milk, rice, bread."]},
    {"type": "h", "text": ["some / any"]},
    {"type": "p", "text": ["some en afirmativas; any en negativas y preguntas.", "some in affirmatives; any in negatives and questions."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I drink [water].~Tomo agua.~bread,rice
I eat [bread] for breakfast.~Como pan en el desayuno.~water,milk
She wants some [rice].~Ella quiere un poco de arroz.~egg,apple
There is [some] milk.~Hay un poco de leche.~a,any
There isn't [any] sugar.~No hay azúcar.~some,a
Do you have [any] eggs?~¿Tienes huevos?~a,an
I want a [banana].~Quiero un plátano.~water,bread
We eat [chicken] and rice.~Comemos pollo y arroz.~juice,milk
I like orange [juice].~Me gusta el jugo de naranja.~meat,bread
He doesn't eat [fish].~Él no come pescado.~water,juice
Can I have some [soup]?~¿Me da un poco de sopa?~egg,banana
How [much] water do you drink?~¿Cuánta agua tomas?~many,old`,
});
})();
