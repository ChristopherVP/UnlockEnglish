"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "contracciones",
  title: ["Contracciones", "Contractions"],
  theory: [
    {"type": "h", "text": ["¿Qué es una contracción?", "What is a contraction?"]},
    {"type": "p", "text": ["Une dos palabras; el apóstrofo reemplaza letras. Es muy común al hablar.", "It joins two words; the apostrophe replaces letters. Very common when speaking."]},
    {"type": "table", "rows": [[["Completa", "Full"], ["Contracción", "Contraction"]], [["I am"], ["I'm"]], [["you are"], ["you're"]], [["he is / she is / it is"], ["he's / she's / it's"]], [["we are / they are"], ["we're / they're"]], [["is not / are not"], ["isn't / aren't"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
[I'm] a student.~Soy estudiante.~He's,You're
[You're] my friend.~Eres mi amigo.~I'm,He's
[He's] tall.~Él es alto.~She's,I'm
[She's] happy.~Ella está feliz.~He's,They're
[It's] cold.~Hace frío.~I'm,You're
[We're] ready.~Estamos listos.~They're,I'm
[They're] here.~Ellos están aquí.~We're,He's
He [isn't] here.~Él no está aquí.~aren't,don't
We [aren't] late.~No llegamos tarde.~isn't,don't
[I'm] not tired.~No estoy cansado.~He's,She's`,
});
})();
