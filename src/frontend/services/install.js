"use strict";
window.App = window.App || {};

(() => {
const { bi, button, el } = window.App;
let installPrompt = null;

window.addEventListener?.("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

if (typeof navigator !== "undefined" && "serviceWorker" in navigator && window.location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch((error) => console.error("No se pudo activar el modo sin conexión:", error));
}

function manualSteps() {
  if (window.location.protocol === "file:") {
    return bi("Para instalar, abre la app desde su página web (https).", "To install, open the app from its website (https).");
  }
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
    return bi("En Safari: Compartir y luego «Añadir a pantalla de inicio».", "In Safari: Share, then “Add to Home Screen”.");
  }
  return bi("En el menú del navegador elige «Instalar app».", "In the browser menu choose “Install app”.");
}

function installButton() {
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return null;
  const help = el("span", { className: "notice", role: "status" });
  const install = async () => {
    if (!installPrompt) return help.replaceChildren(manualSteps());
    try {
      await installPrompt.prompt();
    } catch (error) {
      console.error("No se pudo instalar:", error);
      help.replaceChildren(manualSteps());
    }
    installPrompt = null;
  };
  return el("span", {}, button(bi("⬇ Instalar app", "⬇ Install app"), install, { className: "install" }), help);
}

Object.assign(window.App, { installButton });
})();
