"use strict";
window.App = window.App || {};

(() => {
function createExitGuard(onBack) {
  const warnBeforeClose = (event) => {
    event.preventDefault();
    event.returnValue = "";
  };
  const handleBack = () => {
    window.history.pushState({ guard: true }, "");
    onBack();
  };
  return Object.freeze({
    enable() {
      window.history.pushState({ guard: true }, "");
      window.addEventListener("beforeunload", warnBeforeClose);
      window.addEventListener("popstate", handleBack);
    },
    disable() {
      window.removeEventListener("beforeunload", warnBeforeClose);
      window.removeEventListener("popstate", handleBack);
    },
  });
}

Object.assign(window.App, { createExitGuard });
})();
