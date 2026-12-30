"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el } = window.App;

function confirmExit() {
  if (document.querySelector("dialog.confirm")) return Promise.resolve(false);
  return new Promise((resolve) => {
    const dialog = el("dialog", { className: "confirm" });
    const stay = button(bi("Seguir aquí", "Stay"), () => dialog.close("stay"), { className: "primary", autofocus: true });
    dialog.append(
      el("img", { src: "assets/logo.svg", alt: "", width: 72, height: 72 }),
      el("h2", {}, bi("¿Seguro que quieres salir?", "Are you sure you want to leave?")),
      el("p", {}, bi("Se cerrará tu sesión. Las notas ya calificadas están guardadas.", "You will be signed out. Graded scores are saved.")),
      el("div", { className: "actions" }, stay, button(bi("Sí, salir", "Yes, leave"), () => dialog.close("leave"), { className: "danger" })));
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(dialog.returnValue === "leave");
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}

Object.assign(window.App, { confirmExit });
})();
