"use strict";
window.App = window.App || {};

(() => {
const { bi } = window.App;
const KEY = "unlockenglish.theme";

function readTheme() {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("No se pudo leer el tema:", error);
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch (error) {
    console.warn("No se pudo guardar el tema:", error);
  }
}

function createThemeToggle(toggle) {
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    toggle.replaceChildren(theme === "dark" ? bi("☀️ Claro", "☀️ Light") : bi("🌙 Oscuro", "🌙 Dark"));
  };
  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    saveTheme(next);
  });
  return Object.freeze({
    enable() {
      toggle.hidden = false;
      apply(readTheme());
    },
    disable() {
      toggle.hidden = true;
      delete document.documentElement.dataset.theme;
    },
  });
}

Object.assign(window.App, { createThemeToggle });
})();
