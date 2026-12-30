"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "ropa-clima",
  title: ["Ropa y clima", "Clothes and weather"],
  theory: [
    {"type": "h", "text": ["Ropa", "Clothes"]},
    {"type": "p", "text": ["shirt, T-shirt, pants, dress, shoes, jacket, hat, socks.", "shirt, T-shirt, pants, dress, shoes, jacket, hat, socks."]},
    {"type": "h", "text": ["Clima", "Weather"]},
    {"type": "p", "text": ["What is the weather like? It is sunny, rainy, cloudy, windy, hot, cold.", "What is the weather like? It is sunny, rainy, cloudy, windy, hot, cold."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I wear a blue [shirt].~Uso una camisa azul.~shoes,socks
My [pants] are black.~Mi pantalón es negro.~dress,hat
She has a red [dress].~Ella tiene un vestido rojo.~shoes,pants
My [shoes] are new.~Mis zapatos son nuevos.~hat,shirt
Wear your [jacket], it is cold.~Ponte la chaqueta, hace frío.~dress,socks
He wears a [hat].~Él usa sombrero.~shoes,socks
It is [sunny] today.~Hoy está soleado.~rainy,cloudy
It is [rainy], take an umbrella.~Está lluvioso, lleva un paraguas.~sunny,hot
It is very [windy].~Hace mucho viento.~sunny,hot
It is [cloudy] today.~Hoy está nublado.~sunny,windy`,
});
})();
