"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "ciudad",
  title: ["La ciudad y direcciones", "Places and directions"],
  theory: [
    {"type": "h", "text": ["Lugares", "Places"]},
    {"type": "p", "text": ["bank, park, supermarket, pharmacy, church, museum, station, library.", "bank, park, supermarket, pharmacy, church, museum, station, library."]},
    {"type": "h", "text": ["Direcciones", "Directions"]},
    {"type": "table", "rows": [[["Inglés", "English"], ["Español", "Spanish"]], [["turn left"], ["gira a la izquierda"]], [["turn right"], ["gira a la derecha"]], [["go straight"], ["sigue recto"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
The [bank] is next to the park.~El banco está al lado del parque.~church,museum
I buy food at the [supermarket].~Compro comida en el supermercado.~library,church
I buy medicine at the [pharmacy].~Compro medicina en la farmacia.~museum,park
I read in the [library].~Leo en la biblioteca.~bank,station
The bus is at the [station].~El bus está en la estación.~bank,pharmacy
We play in the [park].~Jugamos en el parque.~bank,pharmacy
Turn [left] here.~Gira a la izquierda aquí.~right,straight
Turn [right] at the church.~Gira a la derecha en la iglesia.~left,straight
Go [straight], please.~Sigue recto, por favor.~left,right
Where is the [museum]?~¿Dónde está el museo?~kitchen,bedroom`,
});
})();
