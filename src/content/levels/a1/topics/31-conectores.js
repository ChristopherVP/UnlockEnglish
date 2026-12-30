"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "conectores",
  title: ["Conectores and, but, or", "Connectors and, but, or"],
  theory: [
    {"type": "h", "text": ["Unir ideas", "Joining ideas"]},
    {"type": "table", "rows": [[["Conector", "Connector"], ["Uso", "Use"]], [["and"], ["y (suma)", "addition"]], [["but"], ["pero (contraste)", "contrast"]], [["or"], ["o (opción)", "choice"]], [["because"], ["porque", "reason"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I have a dog [and] a cat.~Tengo un perro y un gato.~but,or
He is short [but] strong.~Él es bajo pero fuerte.~or,because
Tea [or] coffee?~¿Té o café?~but,because
I like apples [but] I hate bananas.~Me gustan las manzanas pero odio los plátanos.~or,because
She sings [and] dances.~Ella canta y baila.~or,but
Is it red [or] blue?~¿Es rojo o azul?~but,because
I am happy [because] it is Friday.~Estoy feliz porque es viernes.~or,but
We are tired [but] happy.~Estamos cansados pero felices.~or,because
My father [and] my mother work.~Mi padre y mi madre trabajan.~but,because
I can swim [but] I can't drive.~Sé nadar pero no sé manejar.~or,because
Is he a doctor [or] a nurse?~¿Él es doctor o enfermero?~but,because`,
});
})();
