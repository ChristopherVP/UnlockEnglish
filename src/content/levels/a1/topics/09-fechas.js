"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "fechas",
  title: ["Días, meses y estaciones", "Days, months and seasons"],
  theory: [
    {"type": "h", "text": ["Días", "Days"]},
    {"type": "p", "text": ["Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Siempre con mayúscula.", "Monday to Sunday. Always capitalized."]},
    {"type": "h", "text": ["Meses", "Months"]},
    {"type": "p", "text": ["January, February, March, April, May, June, July, August, September, October, November, December.", "Months are always capitalized too."]},
    {"type": "h", "text": ["Estaciones y fechas", "Seasons and dates"]},
    {"type": "p", "text": ["spring, summer, autumn, winter. Para fechas se usan ordinales: first, second, third, fourth, fifth.", "spring, summer, autumn, winter. Dates use ordinals: first, second, third, fourth, fifth."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
Today is [Monday].~Hoy es lunes.~Sunday,Friday
Tomorrow is [Tuesday].~Mañana es martes.~Thursday,Saturday
Today is [Wednesday].~Hoy es miércoles.~Monday,Sunday
The class is on [Thursday].~La clase es el jueves.~Tuesday,Friday
I am happy on [Friday].~Estoy feliz el viernes.~Monday,Sunday
We are at home on [Sunday].~Estamos en casa el domingo.~Saturday,Monday
My birthday is in [May].~Mi cumpleaños es en mayo.~March,June
It is cold in [January].~Hace frío en enero.~July,August
[Summer] is hot.~El verano es caluroso.~Winter,Spring
[Winter] is cold.~El invierno es frío.~Summer,Spring
Today is May [first].~Hoy es primero de mayo.~second,third
[December] is the last month.~Diciembre es el último mes.~November,October`,
});
})();
