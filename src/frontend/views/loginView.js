"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;

function loginView({ auth, onSuccess }) {
  const username = el("input", { type: "text", autocomplete: "username", required: true, maxLength: 20 });
  const password = el("input", { type: "password", autocomplete: "current-password", required: true });
  const message = el("p", { role: "alert" });

  const submit = async (action) => {
    try {
      onSuccess(await auth[action](username.value, password.value));
    } catch (error) {
      message.textContent = error.message;
    }
  };

  const form = el("form", { className: "login", onsubmit: (event) => { event.preventDefault(); submit("login"); } },
    el("h2", { textContent: "Ingresar" }),
    el("label", {}, "Usuario", username),
    el("label", {}, "Contraseña", password),
    el("div", { className: "actions" },
      el("button", { type: "submit", textContent: "Entrar" }),
      button("Crear cuenta", () => submit("register"))),
    message);
  return form;
}

Object.assign(window.App, { loginView });
})();
