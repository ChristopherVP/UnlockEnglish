"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_plurales = createTopic({
  id: "plurales",
  title: "Singular y plural",
  theory: [
    {"type": "h", "value": "Singular y plural"},
    {"type": "p", "value": "Singular es una sola unidad (a book). Plural es más de una (two books). Con plurales no se usa a / an; puedes usar números, some o many."},
    {"type": "h", "value": "Reglas para formar el plural"},
    {"type": "table", "value": [["Regla", "Ejemplos"], ["Regla general: añade -s", "book → books, car → cars"], ["Termina en s, ss, sh, ch, x: añade -es", "bus → buses, box → boxes, watch → watches"], ["Consonante + y: cambia y por -ies", "city → cities, baby → babies"], ["Vocal + y: solo -s", "boy → boys, key → keys"], ["Algunas terminadas en o: -es", "tomato → tomatoes"], ["Irregulares (se memorizan)", "man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people"]]},
    {"type": "h", "value": "Ejemplos"},
    {"type": "tip", "value": "Los adjetivos no tienen plural: two new books, no two news books."},
    {"type": "tip", "value": "Con plural se usa are: The books are new."},
  ],
  examples: `
One book, two books.~Un libro, dos libros.
One car, two cars.~Un carro, dos carros.
One box, two boxes.~Una caja, dos cajas.
One city, two cities.~Una ciudad, dos ciudades.
One child, two children.~Un niño, dos niños.
One man, two men.~Un hombre, dos hombres.
One woman, two women.~Una mujer, dos mujeres.
One watch, two watches.~Un reloj, dos relojes.
Some apples.~Unas manzanas.
Many students.~Muchos estudiantes.
The books are new.~Los libros son nuevos.
I have two keys.~Tengo dos llaves.`,
  vocabulary: `
box~caja
city~ciudad
baby~bebé
boy~niño, chico
watch~reloj
bus~bus
key~llave
child~niño
woman~mujer
foot~pie`,
  tasks: {
    fill: `
A student: singular o plural?~Singular
Books: singular o plural?~Plural
An apple: singular o plural?~Singular
Computers: singular o plural?~Plural
A teacher: singular o plural?~Singular
Friends: singular o plural?~Plural
Car: singular o plural?~Singular
Houses: singular o plural?~Plural
An egg: singular o plural?~Singular
Dogs: singular o plural?~Plural
Escribe el plural de book.~books
Escribe el plural de car.~cars
Escribe el plural de student.~students
Escribe el plural de friend.~friends
Escribe el plural de computer.~computers
Escribe el plural de apple.~apples
Escribe el plural de teacher.~teachers
Escribe el plural de house.~houses
Escribe el singular de books.~book
Escribe el singular de students.~student
Escribe el singular de cars.~car
Escribe el singular de friends.~friend
Elige el plural: one book / two books~two books
Elige el plural: one student / three students~three students
Elige el plural: one apple / four apples~four apples
Completa: one dog, two ___.~dogs
Completa: one computer, five ___.~computers
Completa: one teacher, two ___.~teachers
Completa: one house, three ___.~houses
Completa: one friend, many ___.~friends
¿Se usa a/an normalmente con sustantivos plurales?~No
¿A student es singular o plural?~Singular
¿Students es singular o plural?~Plural
Corrige: an books.~books
Corrige: a students.~students
Completa: She is a ___. (doctor)~doctor
Completa: They are ___. (doctor)~doctors
Completa: I have two ___. (book)~books
Completa: He has one ___. (car)~car
Completa: We are three ___. (friend)~friends
Traduce: un libro.~a book|one book
Traduce: unas manzanas.~some apples|apples
Traduce: dos computadoras.~two computers
Traduce: una casa.~a house|one house
Traduce: muchos estudiantes.~many students|a lot of students
Identifica (singular o plural): an orange.~Singular
Identifica (singular o plural): oranges.~Plural
Identifica (singular o plural): a university.~Singular
Identifica (singular o plural): universities.~Plural
Completa: one apple, two ___.~apples`,
    truefalse: `
El plural regular añade «-s».~V~book → books.
El plural de «box» es «boxs».~F~boxes.
El plural de «city» es «cities».~V~y → ies.
El plural de «boy» es «boies».~F~boys.
El plural de «child» es «childs».~F~children.
El plural de «man» es «men».~V~Es irregular.
Se puede decir «a books».~F~A/an no va con plural.
El plural de «watch» es «watches».~V~Termina en ch.
Los adjetivos llevan «s» en plural.~F~two new books.
El plural de «foot» es «feet».~V~Es irregular.`,
    choice: `
Plural de «book»~books~bookes~bookies
Plural de «box»~boxes~boxs~boxies
Plural de «city»~cities~citys~cityes
Plural de «child»~children~childs~childes
Plural de «man»~men~mans~manes
Plural de «woman»~women~womans~womens
Plural de «bus»~buses~buss~busies
Plural de «key»~keys~keies~keyes
Plural de «tooth»~teeth~tooths~toothes
Plural de «baby»~babies~babys~babyes`,
    error: `
I have two *book*.~books
There are three *childs*.~children
Two *boxs*.~boxes
Many *citys*.~cities
Two *mans*.~men
I see *a* books.~sobra
The *cars* is new.~car
Two news *books*.~sobra
Five *womans*.~women
My *foots* are cold.~feet`,
  },
});
})();
