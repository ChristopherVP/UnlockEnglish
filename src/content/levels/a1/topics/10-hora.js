"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "hora",
  title: ["La hora", "Telling the time"],
  theory: [
    {"type": "h", "text": ["¿Qué hora es?", "What time is it?"]},
    {"type": "p", "text": ["What time is it? se responde con It is...", "Answer What time is it? with It is..."]},
    {"type": "table", "rows": [[["Hora", "Time"], ["En inglés", "In English"]], [["3:00"], ["It is three o'clock."]], [["3:15"], ["It is quarter past three."]], [["3:30"], ["It is half past three."]], [["3:45"], ["It is quarter to four."]]]},
    {"type": "p", "text": ["a.m. es antes del mediodía y p.m. después.", "a.m. is before noon and p.m. after noon."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
What [time] is it?~¿Qué hora es?~day,much
It is three [o'clock].~Son las tres en punto.~past,half
It is [half] past two.~Son las dos y media.~quarter,to
It is [quarter] past five.~Son las cinco y cuarto.~half,o'clock
It is quarter [to] six.~Son las seis menos cuarto.~past,at
It is ten [past] one.~Es la una y diez.~to,at
The class is [at] eight.~La clase es a las ocho.~in,on
It is [noon].~Es mediodía.~midnight,night
It is [midnight].~Es medianoche.~noon,morning
It is [nine] o'clock.~Son las nueve en punto.~five,one`,
});
})();
