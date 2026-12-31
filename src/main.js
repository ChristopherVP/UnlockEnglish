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
const { ReviewService, homeView, createTranslator, TranslationService, confirmExit, createExitGuard, createThemeToggle } = window.App;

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
    const username = displayName.toLowerCase();
    const review = new ReviewService(store, username);
    const courses = new Map(levels.map((level) => [level.id, new CourseService(level, progress, username)]));
    const nameTag = () => el("span", { textContent: `👤 ${displayName}` });
    const logoutButton = () => button(bi("Salir", "Log out"), requestLogout);
    const summarize = () => {
      let unlocked = true;
      return levels.map((level) => {
        const overview = courses.get(level.id).overview();
        const passed = overview.filter((entry) => entry.passed).length;
        const summary = { level, passed, total: overview.length, unlocked };
        unlocked = unlocked && passed === overview.length && level.topics.every((topic) => !review.get(topic.id).pending);
        return summary;
      });
    };
    const showHome = () => {
      goBack = requestLogout;
      userBar.replaceChildren(nameTag(), logoutButton());
      render(homeView({ displayName, summaries: summarize(), onOpenLevel: showLevel }));
    };
    const showLevel = (level) => {
      const course = courses.get(level.id);
      const showTopic = (topicId, focusReview = false) => {
        const { topic, unlocked } = course.status(topicId);
        if (!unlocked) return report("Primero aprueba los temas anteriores.");
        const blocker = review.blocking(level.topics, topicId);
        if (blocker) {
          showTopic(blocker.id, true);
          return report("Termina la corrección pendiente antes de avanzar.");
        }
        goBack = () => showLevel(level);
        userBar.replaceChildren(nameTag());
        return render(topicView({ topic, course, review, speech, report, pronounce, focusReview, onBack: () => showLevel(level) }));
      };
      goBack = showHome;
      userBar.replaceChildren(nameTag(), logoutButton());
      render(levelView({ level, overview: course.overview(), onOpen: showTopic, onBack: showHome }));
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
