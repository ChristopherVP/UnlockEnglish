"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_tobe = createTopic({
  id: "tobe",
  title: "Verbo TO BE: am, is, are",
  theory: [
    {"type": "h", "value": "¿Qué significa TO BE?"},
    {"type": "p", "value": "Significa SER o ESTAR. En presente tiene tres formas: am, is, are. Sirve para decir quién eres, cómo estás, de dónde eres, tu profesión o dónde está algo."},
    {"type": "table", "value": [["Sujeto", "Verbo", "Contracción", "Significado"], ["I", "am", "I'm", "yo soy / estoy"], ["you", "are", "you're", "tú eres / estás"], ["he", "is", "he's", "él es / está"], ["she", "is", "she's", "ella es / está"], ["it", "is", "it's", "es / está"], ["we", "are", "we're", "nosotros somos / estamos"], ["they", "are", "they're", "ellos son / están"]]},
    {"type": "h", "value": "Estructura de la oración afirmativa"},
    {"type": "p", "value": "Sujeto + am / is / are + complemento. Si el sujeto es un nombre o sustantivo, piensa qué pronombre lo reemplaza: Maria (she) is; my parents (they) are."},
    {"type": "h", "value": "Ejemplos"},
    {"type": "h", "value": "Contracciones"},
    {"type": "p", "value": "La contracción une dos palabras y el apóstrofo ocupa el lugar de la letra que se quita: I am = I'm. Se usan al hablar y en textos informales."},
    {"type": "h", "value": "Errores comunes"},
    {"type": "tip", "value": "She are happy es incorrecto. Con she se usa is: She is happy."},
    {"type": "tip", "value": "I is a student es incorrecto. Con I siempre se usa am."},
    {"type": "tip", "value": "Con profesiones se pone a o an: She is a doctor."},
    {"type": "tip", "value": "'s puede significar is (He's tall) o has (He's got a dog). Lo sabrás por lo que sigue."},
  ],
  examples: `
I am happy.~Estoy feliz.
You are very kind.~Eres muy amable.
He is my brother.~Él es mi hermano.
She is a doctor.~Ella es doctora.
It is cold.~Hace frío.
We are ready.~Estamos listos.
They are at home.~Ellos están en casa.
I am from Ecuador.~Soy de Ecuador.
My teacher is nice.~Mi profesor es simpático.
The dogs are small.~Los perros son pequeños.
I'm tired.~Estoy cansado.
The computer is new.~La computadora es nueva.`,
  vocabulary: `
happy~feliz
tired~cansado
ready~listo
kind~amable
new~nuevo
old~viejo
big~grande
small~pequeño
tall~alto
cold~frío`,
  tasks: {
    fill: `
I ___ happy.~am
You ___ a student.~are
He ___ my brother.~is
She ___ a doctor.~is
It ___ a phone.~is
We ___ friends.~are
They ___ at home.~are
I ___ from Ecuador.~am
My teacher ___ kind.~is
The students ___ here.~are
Completa: I ___ Christopher.~am
Completa: Maria ___ my sister.~is
Completa: My parents ___ at home.~are
Completa: The computer ___ new.~is
Completa: You ___ very kind.~are
Completa: We ___ ready.~are
Completa: He ___ tired.~is
Completa: They ___ happy.~are
Completa: It ___ cold.~is
Completa: I ___ a beginner.~am
Traduce: Yo soy estudiante.~I am a student|I'm a student
Traduce: Ella está feliz.~She is happy|She's happy
Traduce: Nosotros somos amigos.~We are friends|We're friends
Traduce: Él está cansado.~He is tired|He's tired
Traduce: Ellos están en casa.~They are at home|They're at home
Traduce: Tú eres mi amigo.~You are my friend|You're my friend
Traduce: Esto es importante.~This is important|It is important|It's important
Traduce: Mi computadora es nueva.~My computer is new
Traduce: Mi madre es profesora.~My mother is a teacher|My mom is a teacher
Traduce: Nosotros estamos listos.~We are ready|We're ready
Elige: She (am/is/are) a teacher.~is
Elige: They (am/is/are) students.~are
Elige: I (am/is/are) fine.~am
Elige: It (am/is/are) a book.~is
Elige: You (am/is/are) my friend.~are
Elige: We (am/is/are) from Ecuador.~are
Elige: He (am/is/are) tall.~is
Elige: I (am/is/are) ready.~am
Elige: The dogs (am/is/are) small.~are
Elige: My sister (am/is/are) happy.~is
Escribe la contracción de I am.~I'm
Escribe la contracción de You are.~You're
Escribe la contracción de He is.~He's
Escribe la contracción de She is.~She's
Escribe la contracción de We are.~We're
Escribe la contracción de They are.~They're
Escribe la forma completa de It's.~It is
Escribe la forma completa de We're.~We are
Escribe la forma completa de He's.~He is
Corrige: She are happy.~She is happy|She's happy
Corrige: I is a student.~I am a student|I'm a student`,
    truefalse: `
Con «I» se usa «am».~V~I am.
Con «she» se usa «are».~F~She is.
«We are» se contrae «we're».~V~El apóstrofo reemplaza la a.
TO BE significa solo «ser».~F~Significa ser o estar.
«They is happy» es correcto.~F~They are happy.
«It's» puede significar «it is».~V~It is = it's.
Con «my parents» se usa «are».~V~Es plural.
Con «you» se usa «is».~F~You are.
«He's» es la contracción de «he is».~V~He is = he's.
«I is» es correcto.~F~I am.`,
    choice: `
I ___ a student.~am~is~are
She ___ happy.~is~am~are
We ___ friends.~are~is~am
My mother ___ a teacher.~is~are~am
The students ___ here.~are~is~am
It ___ a phone.~is~are~am
You ___ my friend.~are~is~am
Contracción de «I am»~I'm~Im'~I's
Contracción de «they are»~they're~their~they's
Tom and Ana ___ young.~are~is~am`,
    error: `
I *is* happy.~am
She *are* a doctor.~is
They *is* at home.~are
We *am* ready.~are
He is *are* my brother.~sobra
The dogs *is* small.~are
You *is* very kind.~are
It *am* cold.~is
My parents *is* here.~are
I am *a* happy.~sobra`,
  },
});
})();
