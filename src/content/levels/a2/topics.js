"use strict";
window.App = window.App || {};

(() => {
const h = (es, en) => ({ type: "h", text: [es, en] });
const p = (es, en) => ({ type: "p", text: [es, en] });
const topic = (id, es, en, theory, sentences) => ({ id: `a2-${id}`, title: [es, en], theory, sentences });

window.App.a2Sources = [
  topic("presentes", "Presente simple y continuo", "Present simple and continuous", [
    h("¿Cuándo uso cada uno?", "When do I use each one?"),
    p("Presente simple: rutinas y hechos (I work every day; he works). Presente continuo: lo que pasa ahora (am/is/are + verbo-ing).",
      "Present simple: routines and facts. Present continuous: what is happening now (am/is/are + verb-ing)."),
  ], `
I [work] every day.~Yo trabajo todos los días.~working,works
I am [working] now.~Yo estoy trabajando ahora.~work,works
She [reads] every night.~Ella lee todas las noches.~read,reading
She is [reading] now.~Ella está leyendo ahora.~read,reads
They [play] football on Sunday.~Ellos juegan fútbol el domingo.~plays,playing
They are [playing] football now.~Ellos están jugando fútbol ahora.~play,plays
He [drinks] coffee every morning.~Él toma café cada mañana.~drink,drinking
We [are] studying English now.~Nosotros estamos estudiando inglés ahora.~is,am
[Do] you work on Monday?~¿Trabajas el lunes?~Are,Is
[Are] you working now?~¿Estás trabajando ahora?~Do,Does`),
  topic("was-were", "Was, were y there was / were", "Was, were and there was / were", [
    h("El pasado de «to be»", "The past of “to be”"),
    p("I, he, she, it usan was; you, we, they usan were. «Había» es there was (uno) o there were (varios).",
      "I, he, she, it take was; you, we, they take were. Use there was (one) or there were (many)."),
  ], `
I [was] at home yesterday.~Yo estuve en casa ayer.~were,am
You [were] at school yesterday.~Tú estuviste en la escuela ayer.~was,are
She [was] happy last week.~Ella estaba feliz la semana pasada.~were,is
We [were] tired last night.~Estábamos cansados anoche.~was,are
They [were] in the park.~Ellos estaban en el parque.~was,is
The food [was] good.~La comida estuvo buena.~were,are
There [was] a dog in the garden.~Había un perro en el jardín.~were,are
There [were] two cats in the house.~Había dos gatos en la casa.~was,is
[Were] you at work yesterday?~¿Estuviste en el trabajo ayer?~Was,Are
He [wasn't] at home last night.~Él no estaba en casa anoche.~weren't,isn't`),
  topic("pasado", "Pasado simple: regulares e irregulares", "Past simple: regular and irregular", [
    h("Acciones terminadas", "Finished actions"),
    p("Los verbos regulares añaden -ed (work → worked). Los irregulares cambian: go → went, eat → ate, see → saw, have → had, buy → bought.",
      "Regular verbs add -ed. Irregular verbs change: go → went, eat → ate, see → saw, have → had, buy → bought."),
  ], `
I [worked] yesterday.~Yo trabajé ayer.~work,working
She [played] football last week.~Ella jugó fútbol la semana pasada.~play,plays
We [studied] English last night.~Estudiamos inglés anoche.~study,studies
He [walked] to school.~Él caminó a la escuela.~walk,walks
I [went] to the park yesterday.~Fui al parque ayer.~go,goed
They [ate] fish last night.~Ellos comieron pescado anoche.~eat,eated
I [saw] your brother yesterday.~Vi a tu hermano ayer.~see,seed
She [had] a cat.~Ella tenía un gato.~have,has
My mother [bought] a new phone.~Mi madre compró un teléfono nuevo.~buy,buyed
He [drank] water.~Él tomó agua.~drink,drinked`),
  topic("did", "Preguntas y negativas con did", "Questions and negatives with did", [
    h("Did y didn't", "Did and didn't"),
    p("En preguntas y negativas usa did / didn't y el verbo vuelve a su forma base: Did you go? I didn't go.",
      "In questions and negatives use did / didn't and the base verb: Did you go? I didn't go."),
  ], `
[Did] you work yesterday?~¿Trabajaste ayer?~Do,Were
Did she [go] to school?~¿Ella fue a la escuela?~went,goes
I [didn't] see the dog.~No vi el perro.~don't,wasn't
He didn't [eat] breakfast.~Él no desayunó.~ate,eats
[What] did you buy?~¿Qué compraste?~Who,Where
[Where] did they go?~¿A dónde fueron ellos?~What,Who
We didn't [play] last week.~No jugamos la semana pasada.~played,plays
Yes, I [did].~Sí, lo hice.~do,was
No, she [didn't].~No, ella no.~doesn't,isn't
[When] did you study?~¿Cuándo estudiaste?~Who,What`),
  topic("futuro", "Going to y will", "Going to and will", [
    h("Hablar del futuro", "Talking about the future"),
    p("Going to: planes ya decididos (I am going to study). Will: decisiones del momento, promesas y predicciones (I will help you).",
      "Going to: decided plans. Will: quick decisions, promises and predictions."),
  ], `
I am [going] to study tomorrow.~Voy a estudiar mañana.~go,will
She [is] going to work on Monday.~Ella va a trabajar el lunes.~are,am
They are going [to] play football.~Ellos van a jugar fútbol.~for,at
We [are] going to buy a car.~Vamos a comprar un auto.~is,am
I [will] help you.~Te ayudaré.~going,am
It will [be] sunny tomorrow.~Mañana estará soleado.~is,was
He [won't] drive today.~Él no manejará hoy.~isn't,don't
[Will] you call me?~¿Me llamarás?~Do,Are
Are you going to [travel]?~¿Vas a viajar?~travels,traveled
I think she will [like] the house.~Creo que a ella le gustará la casa.~likes,liking`),
];
})();
