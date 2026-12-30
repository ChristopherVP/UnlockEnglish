"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "rutinas",
  title: ["Rutinas y pasatiempos", "Routines and hobbies"],
  theory: [
    {"type": "h", "text": ["Rutina diaria", "Daily routine"]},
    {"type": "p", "text": ["wake up, get up, take a shower, have breakfast, go to school, have lunch, have dinner, go to bed.", "wake up, get up, take a shower, have breakfast, go to school, have lunch, have dinner, go to bed."]},
    {"type": "h", "text": ["Frecuencia", "Frequency"]},
    {"type": "p", "text": ["always (siempre), usually (normalmente), sometimes (a veces), never (nunca): van antes del verbo.", "always, usually, sometimes, never go before the verb."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I [wake] up at six.~Me despierto a las seis.~go,have
I take a [shower] in the morning.~Me ducho por la mañana.~breakfast,bed
We have [breakfast] at seven.~Desayunamos a las siete.~dinner,bed
They have [lunch] at school.~Almuerzan en la escuela.~shower,bed
I have [dinner] with my family.~Ceno con mi familia.~shower,school
I go to [bed] at ten.~Me acuesto a las diez.~breakfast,lunch
She [always] reads at night.~Ella siempre lee en la noche.~never,sometimes
He [never] drinks coffee.~Él nunca toma café.~always,usually
I [sometimes] play football.~A veces juego fútbol.~never,always
My hobby is [dancing].~Mi pasatiempo es bailar.~cooking,swimming`,
});
})();
