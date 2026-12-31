"use strict";
window.App = window.App || {};

(() => {
window.App.a2Sources = window.App.a2Sources || [];
window.App.a2Sources.push({
  id: "a2-modales",
  title: ["Have to, should y must", "Have to, should and must"],
  theory: [{"type": "h", "text": ["Have to, should y must", "Have to, should and must"]}, {"type": "p", "text": ["have to: obligación externa. must: obligación fuerte. should: consejo.", "have to: obligation. must: strong. should: advice."]}],
  sentences: `
I [have] to work today.~Tengo que trabajar hoy.~has,must
She [has] to study.~Ella tiene que estudiar.~have,should
You [should] drink water.~Deberías tomar agua.~have,has
You [must] stop here.~Debes detenerte aquí.~have,has
He [doesn't] have to work on Sunday.~Él no tiene que trabajar el domingo.~don't,isn't
You [shouldn't] eat too much sugar.~No deberías comer demasiada azúcar.~don't,haven't
[Do] I have to go?~¿Tengo que ir?~Am,Must
We [mustn't] be late.~No debemos llegar tarde.~don't,aren't
You should [see] a doctor.~Deberías ver a un médico.~to see,seeing
They have [to] help.~Ellos tienen que ayudar.~of,for`,
});
})();
