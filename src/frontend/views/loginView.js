"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el, errorText, installButton } = window.App;

const QUESTIONS = [
  "¿Cómo se llamaba tu primera mascota?",
  "¿En qué ciudad nació tu madre?",
  "¿Cómo se llamaba tu primera escuela?",
  "¿Cuál era tu apodo de niño?",
];

const field = (es, en, control) => el("label", { className: "field" }, bi(es, en), control);
const input = (properties) => el("input", { type: "text", required: true, ...properties });
const link = (es, en, onClick) => button(bi(es, en), onClick, { className: "link" });

function cedulaInput() {
  const control = input({ inputMode: "numeric", maxLength: 10, autocomplete: "off" });
  control.addEventListener("input", () => { control.value = control.value.replace(/\D/g, ""); });
  return control;
}

function lettersOnly(control, forbidden) {
  const clean = () => {
    const value = control.value.normalize("NFC").replace(forbidden, "").replace(/ {2,}/g, " ");
    if (value !== control.value) control.value = value;
  };
  control.addEventListener("input", (event) => { if (!event.isComposing) clean(); });
  control.addEventListener("compositionend", clean);
  return control;
}

const passwordInput = (autocomplete) => input({ type: "password", autocomplete, maxLength: 64 });

function showPasswords(...controls) {
  const check = el("input", { type: "checkbox" });
  check.addEventListener("change", () => controls.forEach((control) => { control.type = check.checked ? "text" : "password"; }));
  return el("label", { className: "check" }, check, bi("Mostrar contraseña", "Show password"));
}

function form({ title, submitLabel, onSubmit, className = "" }, ...children) {
  const message = el("p", { className: "message", role: "alert" });
  const submit = el("button", { type: "submit", className: "primary" }, submitLabel);
  const handle = async (event) => {
    event.preventDefault();
    submit.disabled = true;
    message.replaceChildren();
    try {
      await onSubmit();
    } catch (error) {
      message.replaceChildren(errorText(error.message));
    } finally {
      submit.disabled = false;
    }
  };
  return el("form", { className, onsubmit: handle }, el("h2", {}, title), ...children, message, submit);
}

function signInForm({ auth, onSuccess, show }, notice) {
  const username = input({ autocomplete: "username", maxLength: 20 });
  const password = passwordInput("current-password");
  return form({
    title: bi("Iniciar sesión", "Sign in"), submitLabel: bi("Entrar", "Log in"),
    onSubmit: async () => onSuccess(await auth.login(username.value, password.value)),
  },
    notice ? el("p", { className: "notice" }, notice) : null,
    field("Usuario", "Username", username),
    field("Contraseña", "Password", password),
    showPasswords(password),
    link("¿Olvidaste tu contraseña?", "Forgot your password?", () => show(findForm)),
    el("div", { className: "actions" },
      button(bi("Crear cuenta", "Create account"), () => show(registerForm)),
      installButton()));
}

function registerForm({ auth, onSuccess, show }) {
  const controls = {
    cedula: cedulaInput(),
    username: lettersOnly(input({ autocomplete: "username", maxLength: 20 }), /[^A-Za-z0-9_]/g),
    fullName: lettersOnly(input({ autocomplete: "name", maxLength: 50 }), /[^\p{L}\p{M} ]/gu),
    password: passwordInput("new-password"),
    repeat: passwordInput("new-password"),
    question: el("select", {}, ...QUESTIONS.map((text) => el("option", { value: text }, text))),
    answer: input({ autocomplete: "off", maxLength: 40 }),
  };
  const values = () => Object.fromEntries(Object.entries(controls).map(([key, control]) => [key, control.value]));
  return form({
    title: bi("Crear cuenta", "Create account"), submitLabel: bi("Crear cuenta", "Create account"),
    onSubmit: async () => onSuccess(await auth.register(values())), className: "register",
  },
    field("Cédula", "ID number", controls.cedula),
    field("Usuario", "Username", controls.username),
    field("Apellidos y nombres", "Full name", controls.fullName),
    field("Contraseña (8+, con números)", "Password (8+, with numbers)", controls.password),
    field("Repetir contraseña", "Repeat password", controls.repeat),
    showPasswords(controls.password, controls.repeat),
    field("Pregunta de seguridad", "Security question", controls.question),
    field("Respuesta", "Answer", controls.answer),
    link("Volver a iniciar sesión", "Back to sign in", () => show(signInForm)));
}

function findForm({ auth, show }) {
  const cedula = cedulaInput();
  return form({
    title: bi("Recuperar contraseña", "Recover password"), submitLabel: bi("Buscar cuenta", "Find account"),
    onSubmit: async () => {
      const { question } = auth.findAccount(cedula.value);
      show(resetForm, { cedula: cedula.value, question });
    },
  },
    field("Cédula", "ID number", cedula),
    link("Volver a iniciar sesión", "Back to sign in", () => show(signInForm)));
}

function resetForm({ auth, show }, { cedula, question }) {
  const answer = input({ autocomplete: "off", maxLength: 40 });
  const password = passwordInput("new-password");
  const repeat = passwordInput("new-password");
  return form({
    title: bi("Nueva contraseña", "New password"), submitLabel: bi("Cambiar contraseña", "Change password"),
    onSubmit: async () => {
      await auth.resetPassword({ cedula, answer: answer.value, password: password.value, repeat: repeat.value });
      show(signInForm, bi("Contraseña cambiada. Ya puedes entrar.", "Password changed. You can sign in."));
    },
  },
    el("p", { className: "notice" }, question),
    field("Tu respuesta", "Your answer", answer),
    field("Nueva contraseña", "New password", password),
    field("Repetir contraseña", "Repeat password", repeat),
    showPasswords(password, repeat),
    link("Volver a iniciar sesión", "Back to sign in", () => show(signInForm)));
}

function loginView({ auth, onSuccess }) {
  const panel = el("div", { className: "auth-panel" });
  const show = (createForm, data) => panel.replaceChildren(createForm({ auth, onSuccess, show }, data));
  show(signInForm);
  return el("section", { className: "auth" },
    el("div", { className: "auth-brand" },
      el("img", { src: "assets/logo.svg", alt: "", width: 140, height: 140 }),
      el("h1", {}, "UnlockEnglish"),
      el("p", {}, bi("Desbloquea tu inglés, un tema a la vez.", "Unlock your English, one topic at a time."))),
    panel);
}

Object.assign(window.App, { loginView });
})();
