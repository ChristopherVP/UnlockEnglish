"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "prep-tiempo",
  title: ["Preposiciones de tiempo", "Prepositions of time"],
  theory: [
    {"type": "h", "text": ["in, on, at"]},
    {"type": "table", "rows": [[["Preposición", "Preposition"], ["Se usa con", "Used with"]], [["at"], ["horas, noon, night", "times, noon, night"]], [["on"], ["días y fechas", "days and dates"]], [["in"], ["meses, años, estaciones, la mañana", "months, years, seasons, the morning"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
The class is [at] eight.~La clase es a las ocho.~on,in
I don't work [on] Sunday.~No trabajo el domingo.~in,at
My birthday is [in] May.~Mi cumpleaños es en mayo.~on,at
It is hot [in] summer.~Hace calor en verano.~on,at
I study [in] the morning.~Estudio por la mañana.~at,on
I sleep [at] night.~Duermo por la noche.~on,in
We play [on] Saturday.~Jugamos el sábado.~at,in
They have lunch [at] noon.~Almuerzan al mediodía.~in,on
She works [in] the afternoon.~Ella trabaja en la tarde.~at,on
The party is [on] May first.~La fiesta es el primero de mayo.~in,at`,
});
})();
