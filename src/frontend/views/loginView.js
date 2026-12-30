"use strict";
window.App = window.App || {};

(() => {
const { button, el } = window.App;
const { bi, errorText } = window.App;

function loginView({ auth, onSuccess }) {
  const username = el("input", { type: "text", autocomplete: "username", required: true, maxLength: 20 });
  const password = el("input", { type: "password", autocomplete: "current-password", required: true });
  const message = el("p", { role: "alert" });

  const submit = async (action) => {
    try {
      onSuccess(await auth[action](username.value, password.value));
    } catch (error) {
      message.replaceChildren(errorText(error.message));
    }
  };

  return el("form", { className: "login", onsubmit: (event) => { event.preventDefault(); submit("login"); } },
    el("h2", {}, bi("Ingresar", "Sign in")),
    el("label", {}, bi("Usuario", "Username"), username),
    el("label", {}, bi("Contraseña", "Password"), password),
    el("div", { className: "actions" },
      el("button", { type: "submit" }, bi("Entrar", "Log in")),
      button(bi("Crear cuenta", "Create account"), () => submit("register"))),
    message);
}

Object.assign(window.App, { loginView });
})();
