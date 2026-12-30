"use strict";
window.App = window.App || {};

(() => {
window.App.topicSources = window.App.topicSources || [];
window.App.topicSources.push({
  id: "familia",
  title: ["La familia", "Family"],
  theory: [
    {"type": "h", "text": ["Miembros", "Members"]},
    {"type": "table", "rows": [[["Inglés", "English"], ["Español", "Spanish"]], [["father / mother"], ["padre / madre"]], [["brother / sister"], ["hermano / hermana"]], [["son / daughter"], ["hijo / hija"]], [["grandfather / grandmother"], ["abuelo / abuela"]], [["uncle / aunt"], ["tío / tía"]], [["husband / wife"], ["esposo / esposa"]], [["cousin"], ["primo"]]]},
    {"type": "p", "text": ["parents significa padres (papá y mamá).", "parents means mom and dad."]},
  ],
  // frase con [respuesta] ~ español ~ opciones incorrectas
  sentences: `
My [father] is tall.~Mi padre es alto.~mother,sister
My [mother] is a doctor.~Mi madre es doctora.~father,brother
This is my [brother].~Este es mi hermano.~sister,aunt
Ana is my [sister].~Ana es mi hermana.~brother,uncle
They have a [son].~Ellos tienen un hijo.~daughter,wife
Their [daughter] is small.~Su hija es pequeña.~son,husband
My [grandmother] is kind.~Mi abuela es amable.~grandfather,uncle
My [grandfather] is old.~Mi abuelo es viejo.~grandmother,aunt
My [uncle] is from Peru.~Mi tío es de Perú.~aunt,mother
My [aunt] is a teacher.~Mi tía es profesora.~uncle,father
Her [husband] is nice.~Su esposo es simpático.~wife,sister
His [wife] is happy.~Su esposa está feliz.~husband,brother
I have one [cousin].~Tengo un primo.~parent,wife`,
});
})();
