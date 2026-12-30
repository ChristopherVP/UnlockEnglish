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
A B [C] D~letras A, B, C, D~G,K
E [F] G H~letras E, F, G, H~S,M
[I] J K L~letras I, J, K, L~E,Y
M N [O] P~letras M, N, O, P~U,Q
Q R [S] T~letras Q, R, S, T~F,X
U V [W] X~letras U, V, W, X~M,B
W X Y [Z]~letras W, X, Y, Z~C,S
A [E] I O U~las vocales~I,Y
C A [T]~letras de «gato» en inglés~D,B
D O [G]~letras de «perro» en inglés~J,Q
B O O [K]~letras de «libro» en inglés~Q,G
P E [N]~letras de «bolígrafo» en inglés~M,H`,
  spell: "cat dog book pen car house apple school name sun red blue",
});
})();
