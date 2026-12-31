"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-cantidades",
  title: ["Much, many, some, any y a lot of", "Quantities"],
  theory: [{"type": "h", "text": ["Much, many, some, any y a lot of", "Quantities"]}, {"type": "p", "text": ["many y how many: contables. much y how much: incontables. some: afirmativas; any: negativas y preguntas.", "many: countable. much: uncountable. some/any."]}],
  sentences: `
How [much] water do you drink?~¿Cuánta agua tomas?~many,any
How [many] books do you have?~¿Cuántos libros tienes?~much,any
I have [a] lot of friends.~Tengo muchos amigos.~an,the
There is [some] milk.~Hay un poco de leche.~many,a
There aren't [any] eggs.~No hay huevos.~some,much
Do you have [any] money?~¿Tienes algo de dinero?~many,a
I don't have [much] time.~No tengo mucho tiempo.~many,some
She has [many] shirts.~Ella tiene muchas camisas.~much,any
We need [some] rice.~Necesitamos un poco de arroz.~many,a
How [much] is the jacket?~¿Cuánto cuesta la chaqueta?~many,old`,
});
})();
