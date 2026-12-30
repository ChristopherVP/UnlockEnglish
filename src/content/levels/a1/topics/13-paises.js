"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "paises",
  title: ["Países y nacionalidades", "Countries and nationalities"],
  theory: [
    {"type": "h", "text": ["País y nacionalidad", "Country and nationality"]},
    {"type": "table", "rows": [[["País", "Country"], ["Nacionalidad", "Nationality"]], [["Ecuador"], ["Ecuadorian"]], [["Peru"], ["Peruvian"]], [["Colombia"], ["Colombian"]], [["Spain"], ["Spanish"]], [["Mexico"], ["Mexican"]], [["the United States"], ["American"]], [["England"], ["English"]]]},
    {"type": "p", "text": ["Las nacionalidades van con mayúscula. Where are you from? I am from Ecuador.", "Nationalities are capitalized. Where are you from? I am from Ecuador."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
I am from [Ecuador].~Soy de Ecuador.~Ecuadorian,English
I am [Ecuadorian].~Soy ecuatoriano.~Ecuador,Spain
She is from [Peru].~Ella es de Perú.~Peruvian,Mexican
He is [Colombian].~Él es colombiano.~Colombia,Peru
They are from [Spain].~Ellos son de España.~Spanish,Mexican
My teacher is [American].~Mi profesor es estadounidense.~England,Spain
Tom is from [England].~Tom es de Inglaterra.~English,American
We are [Mexican].~Somos mexicanos.~Mexico,Peru
[Where] are you from?~¿De dónde eres?~What,Who
I speak [Spanish].~Hablo español.~Spain,Ecuador`,
});
})();
