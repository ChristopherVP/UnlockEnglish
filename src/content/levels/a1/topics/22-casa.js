"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "casa",
  title: ["La casa y there is / there are", "House and there is / there are"],
  theory: [
    {"type": "h", "text": ["Habitaciones", "Rooms"]},
    {"type": "p", "text": ["kitchen, bedroom, bathroom, living room, dining room, garden.", "kitchen, bedroom, bathroom, living room, dining room, garden."]},
    {"type": "h", "text": ["There is / There are"]},
    {"type": "p", "text": ["Significan hay. There is con singular; there are con plural.", "Use there is with singular and there are with plural."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
There [is] a bed in my bedroom.~Hay una cama en mi dormitorio.~are,am
There [are] two chairs in the kitchen.~Hay dos sillas en la cocina.~is,am
There is a table in the dining [room].~Hay una mesa en el comedor.~door,house
I cook in the [kitchen].~Cocino en la cocina.~bathroom,garden
I sleep in my [bedroom].~Duermo en mi dormitorio.~kitchen,garden
The shower is in the [bathroom].~La ducha está en el baño.~bedroom,kitchen
The sofa is in the [living] room.~El sofá está en la sala.~dining,bath
There are flowers in the [garden].~Hay flores en el jardín.~bathroom,bed
The [window] is open.~La ventana está abierta.~bed,sofa
[Is] there a bathroom here?~¿Hay un baño aquí?~Are,Am`,
});
})();
