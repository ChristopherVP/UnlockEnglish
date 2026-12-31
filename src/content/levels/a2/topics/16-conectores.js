"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-conectores",
  title: ["And, but, because y so", "And, but, because and so"],
  theory: [{"type": "h", "text": ["And, but, because y so", "And, but, because and so"]}, {"type": "p", "text": ["and suma, but contrasta, because da la causa, so da el resultado.", "addition, contrast, reason, result."]}],
  sentences: `
I like tea [and] coffee.~Me gustan el té y el café.~but,because
He is small [but] strong.~Es pequeño pero fuerte.~so,because
I am happy [because] it is Friday.~Estoy feliz porque es viernes.~so,but
It is cold, [so] I wear a jacket.~Hace frío, así que uso chaqueta.~because,but
She studies [because] she wants to learn.~Ella estudia porque quiere aprender.~so,but
I want to go, [but] I am tired.~Quiero ir, pero estoy cansado.~because,so
He was hungry, [so] he ate.~Tenía hambre, así que comió.~because,but
We have a dog [and] a cat.~Tenemos un perro y un gato.~so,because
I can't call [because] I don't have a phone.~No puedo llamar porque no tengo teléfono.~so,and
It rained, [so] we stayed at home.~Llovió, así que nos quedamos en casa.~because,but`,
});
})();
