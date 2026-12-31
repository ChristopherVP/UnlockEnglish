"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "alfabeto",
  title: ["Alfabeto y deletreo", "Alphabet and spelling"],
  theory: [
    {"type": "h", "text": ["El alfabeto", "The alphabet"]},
    {"type": "p", "text": ["El inglés tiene 26 letras. Cada letra tiene un nombre que sirve para deletrear.", "English has 26 letters. Each letter has a name used for spelling."]},
    {"type": "table", "rows": [[["Letra", "Letter"], ["Se pronuncia (español)", "Sounds like (Spanish)"]], [["A B C D E F"], ["ei, bi, si, di, i, ef"]], [["G H I J K L"], ["yi, eich, ai, yei, kei, el"]], [["M N O P Q R"], ["em, en, ou, pi, kiu, ar"]], [["S T U V W X"], ["es, ti, iu, vi, dábol-iu, eks"]], [["Y Z"], ["uái, zi"]]]},
    {"type": "h", "text": ["Cómo deletrear", "How to spell"]},
    {"type": "p", "text": ["Para pedir que deletreen: How do you spell it? Se dice letra por letra: cat = C - A - T.", "To ask for spelling: How do you spell it? Say it letter by letter: cat = C - A - T."]},
    {"type": "p", "text": ["Cuidado: A suena «ei», E suena «i» e I suena «ai».", "Careful: A sounds \"ay\", E sounds \"ee\" and I sounds \"eye\"."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
A B [C] D~secuencia del abecedario~G,K
E [F] G H~secuencia del abecedario~S,M
[I] J K L~secuencia del abecedario~E,Y
M N [O] P~secuencia del abecedario~U,Q
Q R [S] T~secuencia del abecedario~F,X
U V [W] X~secuencia del abecedario~M,B
W X Y [Z]~secuencia del abecedario~C,S
A [E] I O U~las vocales~I,Y
C A [T]~deletrea «gato» en inglés~D,B
D O [G]~deletrea «perro» en inglés~J,Q
B O O [K]~deletrea «libro» en inglés~Q,G
P E [N]~deletrea «bolígrafo» en inglés~M,H`,
  spell: "cat dog book pen car house apple school name sun red blue",
});
})();
