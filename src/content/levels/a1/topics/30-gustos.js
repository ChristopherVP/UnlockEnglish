"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "gustos",
  title: ["Like, love, hate + -ing", "Like, love, hate + -ing"],
  theory: [
    {"type": "h", "text": ["Gustos", "Likes"]},
    {"type": "p", "text": ["like (gustar), love (encantar), hate (odiar) + verbo con -ing: I like reading. Con he/she: likes, loves, hates.", "like, love, hate + verb-ing: I like reading. With he/she: likes, loves, hates."]},
    {"type": "table", "rows": [[["Verbo", "Verb"], ["-ing"]], [["read"], ["reading"]], [["dance"], ["dancing"]], [["swim"], ["swimming"]]]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I like [reading].~Me gusta leer.~read,reads
She loves [dancing].~A ella le encanta bailar.~dance,dances
He hates [cooking].~Él odia cocinar.~cook,cooks
We like [swimming].~Nos gusta nadar.~swim,swims
They love [playing] football.~Les encanta jugar fútbol.~play,plays
My mother [likes] coffee.~A mi madre le gusta el café.~like,liking
I [hate] cold water.~Odio el agua fría.~love,like
Do you like [running]?~¿Te gusta correr?~run,runs
I don't like [driving].~No me gusta manejar.~drive,drives
Tom [loves] music.~A Tom le encanta la música.~love,loving`,
});
})();
