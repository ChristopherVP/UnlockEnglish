"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_preguntas = createTopic({
  id: "preguntas",
  title: "Preguntas con TO BE",
  theory: [
    {"type": "h", "value": "Preguntas con TO BE"},
    {"type": "p", "value": "El verbo pasa delante del sujeto: You are happy → Are you happy?"},
    {"type": "table", "value": [["Pregunta", "Respuesta corta"], ["Am I late?", "Yes, you are. / No, you aren't."], ["Is she happy?", "Yes, she is. / No, she isn't."], ["Are they here?", "Yes, they are. / No, they aren't."]]},
    {"type": "h", "value": "Palabras interrogativas"},
    {"type": "table", "value": [["Palabra", "Significa", "Ejemplo"], ["What", "qué", "What is your name?"], ["Where", "dónde", "Where are you from?"], ["Who", "quién", "Who is he?"], ["How", "cómo", "How are you?"]]},
    {"type": "tip", "value": "En respuestas cortas afirmativas no se contrae: Yes, I am."},
  ],
  examples: `
Are you a student?~¿Eres estudiante?
Is he your brother?~¿Él es tu hermano?
Is she happy?~¿Ella está feliz?
Is it a dog?~¿Es un perro?
Are we late?~¿Llegamos tarde?
Are they at home?~¿Están en casa?
Am I ready?~¿Estoy listo?
Where are you from?~¿De dónde eres?
What is your name?~¿Cómo te llamas?
How are you?~¿Cómo estás?
Yes, I am.~Sí.
No, she isn't.~No.`,
  vocabulary: `
what~qué
where~dónde
who~quién
how~cómo
name~nombre
yes~sí
no~no
late~tarde
city~ciudad
job~trabajo`,
  tasks: {
    fill: `
___ you a student?~Are
___ he your brother?~Is
___ I late?~Am
___ they at home?~Are
Convierte en pregunta: She is happy.~Is she happy?
Convierte en pregunta: You are ready.~Are you ready?
Traduce: ¿Eres estudiante?~Are you a student?
Traduce: ¿Cómo estás?~How are you?
___ are you from? (dónde)~Where
___ is your name? (qué)~What
Respuesta corta afirmativa: Are you happy?~Yes, I am
Respuesta corta negativa: Is she here?~No, she is not`,
    truefalse: `
En preguntas, TO BE va antes del sujeto.~V~Are you...?
«You are happy?» es la forma estándar de preguntar.~F~Are you happy?
«Where» significa «dónde».~V~Where are you?
La respuesta corta «Yes, I'm» es correcta.~F~Yes, I am.
«No, she isn't» es correcto.~V~Respuesta corta negativa.
Con «he» se pregunta con «are».~F~Is he...?
«What» significa «quién».~F~What = qué; who = quién.
«How are you?» significa «¿cómo estás?».~V~Es un saludo.
Las preguntas en inglés llevan «¿» al inicio.~F~Solo ? al final.
Con «they» se pregunta con «are».~V~Are they...?`,
    choice: `
___ you a student?~Are~Is~Am
___ she your sister?~Is~Are~Am
___ I late?~Am~Is~Are
___ they at home?~Are~Is~Am
___ are you from?~Where~Who~How
___ is your name?~What~Where~How
___ are you?~How~What~Is
Respuesta a «Are you happy?»~Yes, I am~Yes, I'm~Yes, you is
Respuesta a «Is he tall?»~No, he isn't~No, he aren't~No, isn't he
___ is that man?~Who~Where~How`,
    error: `
*Is* you a student?~Are
*Are* she happy?~Is
*Are* I late?~Am
Where *is* you from?~are
What *are* your name?~is
Are they *is* at home?~sobra
Yes, I *'m*.~am
No, he *aren't*.~isn't
*How* are you from?~Where
Do *are* you ready?~sobra`,
  },
});
})();
