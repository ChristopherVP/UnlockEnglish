"use strict";
window.App = window.App || {};

(() => {
const { createTopic } = window.App;

window.App.topic_negativas = createTopic({
  id: "negativas",
  title: "Oraciones negativas",
  theory: [
    {"type": "h", "value": "Negaciones con TO BE"},
    {"type": "p", "value": "Se pone not después de am, is o are: sujeto + TO BE + not + complemento."},
    {"type": "table", "value": [["Sujeto", "Completa", "Contracción"], ["I", "am not", "I'm not"], ["he, she, it", "is not", "isn't"], ["you, we, they", "are not", "aren't"]]},
    {"type": "tip", "value": "Amn't no existe: se dice I'm not."},
    {"type": "tip", "value": "También puedes decir he's not o they're not."},
  ],
  examples: `
I am not a teacher.~No soy profesor.
You are not late.~No llegas tarde.
He is not tall.~Él no es alto.
She is not happy.~Ella no está feliz.
It is not cold.~No hace frío.
We are not ready.~No estamos listos.
They are not at home.~Ellos no están en casa.
I'm not tired.~No estoy cansado.
She isn't my sister.~Ella no es mi hermana.
They aren't students.~Ellos no son estudiantes.
The book isn't new.~El libro no es nuevo.
My parents aren't here.~Mis padres no están aquí.`,
  vocabulary: `
late~tarde, atrasado
hungry~hambriento
busy~ocupado
sad~triste
angry~enojado
sick~enfermo
easy~fácil
difficult~difícil
open~abierto
closed~cerrado`,
  tasks: {
    fill: `
I ___ a teacher. (negativo)~am not
He ___ tall. (contracción negativa)~isn't
They ___ here. (contracción negativa)~aren't
Traduce: No estoy listo.~I am not ready
Traduce: Ella no es mi hermana.~She is not my sister
Traduce: Nosotros no estamos en casa.~We are not at home
Convierte a negativo: He is a doctor.~He is not a doctor
Convierte a negativo: We are ready.~We are not ready
Corrige: They not are students.~They are not students
You ___ late. (negativo, dos palabras)~are not
It ___ cold. (negativo, dos palabras)~is not
Convierte a negativo: I am happy.~I am not happy`,
    truefalse: `
Para negar TO BE se añade «not» después del verbo.~V~He is not.
«Amn't» es la contracción de «am not».~F~Se dice I'm not.
«Isn't» significa «is not».~V~Es su contracción.
Se dice «He not is tall».~F~He is not tall.
«Aren't» se usa con «they».~V~They aren't.
«Aren't» se usa con «she».~F~She isn't.
«I'm not» es correcto.~V~I am not.
«We isn't» es correcto.~F~We aren't.
«They're not» es correcto.~V~También se usa.
Para negar TO BE se usa «don't».~F~Solo se añade not.`,
    choice: `
I ___ a doctor. (negativo)~am not~is not~not am
She ___ here. (negativo)~isn't~aren't~amn't
They ___ ready. (negativo)~aren't~isn't~not are
¿Contracción de «is not»?~isn't~is'nt~int
¿Contracción de «are not»?~aren't~are'nt~arn't
Negativo de «He is happy»~He is not happy~He not is happy~He is happy not
Negativo de «We are friends»~We aren't friends~We isn't friends~We don't friends
Negativo de «I am sad»~I'm not sad~I amn't sad~I not sad
It ___ cold. (negativo)~isn't~aren't~not
My parents ___ at home. (negativo)~aren't~isn't~am not`,
    error: `
He *not* is a doctor.~sobra
I *amn't* tired.~'m not
They *isn't* here.~aren't
She *aren't* happy.~isn't
We are *no* ready.~not
It is not *no* cold.~sobra
You *isn't* late.~aren't
The book *aren't* new.~isn't
I am not *is* busy.~sobra
My parents *isn't* at home.~aren't`,
  },
});
})();
