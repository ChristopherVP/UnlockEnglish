"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-pronombres",
  title: ["Pronombres de objeto y posesivos", "Object and possessive pronouns"],
  theory: [{"type": "h", "text": ["Pronombres de objeto y posesivos", "Object and possessive pronouns"]}, {"type": "p", "text": ["Objeto: me, you, him, her, it, us, them. Posesivos: mine, yours, his, hers, ours, theirs.", "Object and possessive pronouns."]}],
  sentences: `
Call [me] tomorrow.~Llámame mañana.~I,my
I see [him] every day.~Lo veo a él todos los días.~he,his
She likes [them].~A ella le gustan (ellos).~they,their
Can you help [us]?~¿Puedes ayudarnos?~we,our
I love [her].~La amo (a ella).~she,hers
This book is [mine].~Este libro es mío.~my,me
Is that bag [yours]?~¿Esa mochila es tuya?~your,you
The house is [ours].~La casa es nuestra.~our,us
The car is [theirs].~El auto es de ellos.~their,them
That pen is [his].~Ese bolígrafo es de él.~him,he`,
});
})();
