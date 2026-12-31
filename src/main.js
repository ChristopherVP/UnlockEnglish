"use strict";
window.App = window.App || {};

(() => {
const { JsonStore } = window.App;
const { ProgressRepository } = window.App;
const { UserRepository } = window.App;
const { AuthService } = window.App;
const { CourseService } = window.App;
const { levels } = window.App;
const { pronounce } = window.App;
const { button, el } = window.App;
const { SpeechService } = window.App;
const { levelView } = window.App;
const { loginView } = window.App;
const { topicView } = window.App;
const { bi, errorText, initLanguageToggle } = window.App;
const { homeView, createTranslator, TranslationService, confirmExit, createExitGuard, createThemeToggle } = window.App;

/* Punto de composición: aquí se crean las dependencias y se conectan. */

const app = document.getElementById("app");
const userBar = document.getElementById("user-bar");
const alertBox = document.getElementById("alert");

function report(message) {
  alertBox.replaceChildren(errorText(message));
  alertBox.hidden = false;
}

function render(view) {
  alertBox.hidden = true;
  app.replaceChildren(view);
  window.scrollTo(0, 0);
}

function start() {
  const store = new JsonStore(window.localStorage);
  const auth = new AuthService(new UserRepository(store));
  const progress = new ProgressRepository(store);
  const speech = new SpeechService(window);
  const [level] = levels;

  const theme = createThemeToggle(document.getElementById("theme-toggle"));
  const translator = createTranslator({
    toggle: document.getElementById("translator-toggle"),
    speech,
    service: new TranslationService((url) => window.fetch(url)),
  });
  let goBack = () => {};
  const guard = createExitGuard(() => translator.close() || goBack());

  const showLogin = () => {
    guard.disable();
    theme.disable();
    translator.disable();
    userBar.replaceChildren();
    render(loginView({ auth, onSuccess: openSession }));
  };

  const requestLogout = async () => {
    if (await confirmExit()) showLogin();
  };

  function openSession(displayName) {
    const course = new CourseService(level, progress, displayName.toLowerCase());
    const nameTag = () => el("span", { textContent: `👤 ${displayName}` });
    const showHome = () => {
      goBack = requestLogout;
      userBar.replaceChildren(nameTag(), button(bi("Salir", "Log out"), requestLogout));
      render(homeView({ displayName, overview: course.overview(), onOpenLevel: showLevel }));
    };
    const showLevel = () => {
      goBack = showHome;
      userBar.replaceChildren(nameTag(), button(bi("Salir", "Log out"), requestLogout));
      render(levelView({ level, overview: course.overview(), onOpen: showTopic, onBack: showHome }));
    };
    const showTopic = (topicId) => {
      const { topic, unlocked } = course.status(topicId);
      if (!unlocked) return report("Primero aprueba los temas anteriores.");
      goBack = showLevel;
      userBar.replaceChildren(nameTag());
      return render(topicView({ topic, course, speech, report, pronounce, onBack: showLevel }));
    };
    theme.enable();
    translator.enable();
    guard.enable();
    showHome();
  }

  initLanguageToggle(document.getElementById("lang-toggle"));
  showLogin();
}

window.addEventListener("error", (event) => report(`Error: ${event.message}`));
window.addEventListener("unhandledrejection", (event) => report(`Error: ${event.reason?.message ?? event.reason}`));
start();
})();
