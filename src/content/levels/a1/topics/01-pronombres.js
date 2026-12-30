"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_pronombres = createTopic({
  id: "pronombres",
  title: "Pronombres personales",
  theory: [
    {"type": "h", "value": "¿Qué es un pronombre personal?"},
    {"type": "p", "value": "Es una palabra que reemplaza al nombre de una persona, animal o cosa para no repetirlo. En inglés el sujeto es obligatorio: en español decimos «Soy estudiante», pero en inglés se dice I am a student."},
    {"type": "table", "value": [["Pronombre", "Significado", "Pronunciación", "Se usa para"], ["I", "yo", "ái", "uno mismo"], ["you", "tú, usted, ustedes", "yu", "la persona o personas con quienes hablas"], ["he", "él", "ji", "un hombre o niño"], ["she", "ella", "shi", "una mujer o niña"], ["it", "eso, ello", "it", "cosas y animales"], ["we", "nosotros, nosotras", "uí", "un grupo que te incluye"], ["they", "ellos, ellas", "déi", "un grupo que no te incluye (personas, animales o cosas)"]]},
    {"type": "h", "value": "Cómo elegir el pronombre"},
    {"type": "table", "value": [["Si hablas de", "Usa"], ["Tom, my father, your brother", "he"], ["Maria, my mother", "she"], ["the computer, my school, the dog", "it"], ["my sister and I, my friends and I", "we"], ["Ana and Luis, the books", "they"], ["you and your friend", "you"]]},
    {"type": "h", "value": "Ejemplos"},
    {"type": "h", "value": "Detalles importantes"},
    {"type": "tip", "value": "I siempre se escribe con mayúscula, incluso en medio de una oración."},
    {"type": "tip", "value": "You sirve para singular y plural: se entiende por el contexto."},
    {"type": "tip", "value": "Para una mascota que conoces (por su nombre o sexo) también puedes usar he o she."},
    {"type": "tip", "value": "No confundas sujeto (I, he, she, we, they) con objeto (me, him, her, us, them). Antes del verbo va el sujeto: He is my friend, no Him is my friend."},
  ],
  examples: `
I am a student.~Soy estudiante.
You are my friend.~Tú eres mi amigo.
He is my father.~Él es mi padre.
She is my mother.~Ella es mi madre.
It is a dog.~Es un perro.
We are at home.~Estamos en casa.
They are teachers.~Ellos son profesores.
He is tall.~Él es alto.
She is happy.~Ella está feliz.
It is big.~Es grande.
We are friends.~Somos amigos.
They are here.~Ellos están aquí.`,
  vocabulary: `
father~padre
mother~madre
brother~hermano
sister~hermana
friend~amigo
teacher~profesor
student~estudiante
dog~perro
school~escuela
home~hogar, casa`,
  tasks: {
    fill: `
Completa: ___ am a student.~I
Completa: ___ are my friend.~You
Completa: ___ is my brother.~He
Completa: ___ is my sister.~She
Completa: ___ is a computer.~It
Completa: ___ are students.~We|They|You
Completa: ___ are teachers.~They|We|You
Traduce «yo» al inglés.~I
Traduce «ella» al inglés.~She
Traduce «nosotros» al inglés.~We
Traduce «ellos/ellas» al inglés.~They
Traduce «tú/usted» al inglés.~You
Traduce «él» al inglés.~He
¿Qué pronombre usarías para un perro cuando no dices su nombre?~It
Reemplaza «Maria» por un pronombre: Maria is happy.~She
Reemplaza «Tom» por un pronombre: Tom is tall.~He
Reemplaza «Ana and Luis» por un pronombre.~They
Reemplaza «my friends and I» por un pronombre.~We
Reemplaza «the computer» por un pronombre.~It
Reemplaza «your brother» por un pronombre.~He
Completa: ___ have a book. (yo)~I
Completa: ___ are at school. (ustedes)~You
Completa: ___ is my teacher. (mujer)~She
Completa: ___ is my father.~He
Completa: ___ are at home. (mi familia y yo)~We
Completa: ___ are my classmates.~They
Completa: ___ is blue. (el teléfono)~It
¿Cuál es el pronombre para hablar de ti mismo?~I
¿Cuál es el pronombre para hablar directamente con otra persona?~You
¿Cuál es el pronombre para un grupo que te incluye?~We
Corrige: Me am Christopher.~I am Christopher|I'm Christopher
Corrige: Her is happy. (hablando de ella)~She is happy|She's happy
Corrige: Them are students.~They are students|They're students
Corrige: Him is my friend.~He is my friend|He's my friend
Elige el pronombre: My mother = ___~She
Elige el pronombre: My father = ___~He
Elige el pronombre: My classmates = ___~They
Elige el pronombre: My school = ___~It
Elige el pronombre: My sister and I = ___~We
Elige el pronombre: The books = ___~They
Traduce: «Él es mi amigo».~He is my friend|He's my friend
Traduce: «Ella es estudiante».~She is a student|She's a student
Traduce: «Nosotros estamos aquí».~We are here|We're here
Traduce: «Ellos son profesores».~They are teachers|They're teachers
Traduce: «Tú eres amable».~You are kind|You're kind
Traduce: «Eso es un libro».~It is a book|It's a book|That is a book|That's a book
Completa: ___ am from Ecuador.~I
Completa: Carlos and I = ___~We
Completa: Peter and Mary = ___~They
Completa: The dog = ___~It|He|She`,
    truefalse: `
«I» significa «yo».~V~I = yo.
«She» se usa para un hombre.~F~Para un hombre se usa he.
«It» sirve para cosas y animales.~V~Ejemplo: It is a computer.
«We» significa «ellos».~F~We = nosotros.
«They» sirve para personas y también para cosas.~V~The books = they.
«You» solo se usa en singular.~F~Sirve para singular y plural.
«My mother» se reemplaza con «she».~V~Es una mujer.
«Ana and Luis» se reemplaza con «we».~F~No te incluye: they.
«I» siempre se escribe en mayúscula.~V~Incluso en medio de la oración.
«My sister and I» se reemplaza con «we».~V~Te incluye.`,
    choice: `
Maria = ___~she~he~it
Tom = ___~he~she~they
The computer = ___~it~he~we
My friends and I = ___~we~they~you
The books = ___~they~it~we
¿Cómo se dice «yo»?~I~me~my
¿Cómo se dice «ellos»?~they~we~you
My father = ___~he~it~she
You and your friend = ___~you~we~they
The school = ___~it~she~they`,
    error: `
*Me* am a student.~I
*Her* is my sister.~She
*Them* are friends.~They
*Him* is tall.~He
Maria is my friend. *He* is happy.~She
Tom is here. *She* is my brother.~He
The books are new. *It* are blue.~They
My sister and I are ready. *They* are happy.~We
The dog is small. *They* is nice.~It
He *he* is my father.~sobra`,
  },
});
})();
