"use strict";
window.App = window.App || {};

(() => {
const { PASSING_SCORE, REQUIRED_TASKS } = window.App;
const { button, el } = window.App;
const { bi } = window.App;
const { quizTask, reviewTask } = window.App;
const { speakingTask } = window.App;
const { writingTask } = window.App;
const { theoryView } = window.App;

const TASK_LABELS = {
  fill: ["Completar", "Fill in"], truefalse: ["Verdadero o falso", "True or false"],
  choice: ["Opción múltiple", "Multiple choice"], error: ["Encontrar el error", "Find the mistake"],
  listening: ["Comprensión auditiva", "Listening"], speaking: ["Hablar (opcional)", "Speaking (optional)"],
};
const WRITING = ["Escritura (opcional)", "Writing (optional)"];
const EXTRA_TASKS = { speaking: speakingTask, writing: writingTask };

function topicView({ topic, course, review, speech, report, pronounce, onBack, focusReview = false }) {
  const labels = topic.id === "evaluacion" ? { ...TASK_LABELS, writing: WRITING } : TASK_LABELS;
  const taskIds = Object.keys(labels);
  const summary = el("p", { className: "result", role: "status" });
  const panels = taskIds.map(() => el("div", { role: "region", hidden: true }));
  const tabs = taskIds.map((taskId, i) => button("", () => toggle(i), { ariaExpanded: "false" }));
  const reviewPanel = el("div", { role: "region", hidden: true });
  const reviewTab = button("", () => (reviewPanel.hidden ? openReview() : closeAll()), { ariaExpanded: "false" });

  function show(tab, panel) {
    closeAll();
    panel.hidden = false;
    tab.setAttribute("aria-expanded", "true");
  }

  function closeAll() {
    [...panels, reviewPanel].forEach((panel) => { panel.hidden = true; });
    [...tabs, reviewTab].forEach((tab) => tab.setAttribute("aria-expanded", "false"));
  }

  function toggle(i) {
    if (!panels[i].hidden) return closeAll();
    if (!panels[i].hasChildNodes()) panels[i].append(createTask(taskIds[i]));
    return show(tabs[i], panels[i]);
  }

  function refreshReview() {
    const { items, pending } = review.get(topic.id);
    const mark = pending ? " ⚠" : "";
    reviewTab.disabled = items.length === 0;
    reviewTab.replaceChildren(bi(`Corrección (${items.length})${mark}`, `Review (${items.length})${mark}`));
  }

  function openReview() {
    const onComplete = () => {
      review.complete(topic.id);
      refreshReview();
    };
    reviewPanel.replaceChildren(reviewTask({ items: review.get(topic.id).items, speech, report, onComplete }));
    show(reviewTab, reviewPanel);
  }

  function refresh() {
    const scores = course.taskScores(topic.id);
    taskIds.forEach((taskId, i) => {
      const suffix = scores[taskId] === undefined ? "" : ` · ${scores[taskId]}`;
      tabs[i].replaceChildren(bi(...labels[taskId].map((label) => label + suffix)));
    });
    const { score, passed } = course.status(topic.id);
    const done = REQUIRED_TASKS.filter((task) => scores[task] !== undefined).length;
    summary.replaceChildren(passed
      ? bi(`Tema aprobado con ${score}/100. Ya se desbloqueó el siguiente.`, `Topic passed with ${score}/100. The next one is unlocked.`)
      : bi(`Nota: ${score}/100 · Tareas: ${done}/${REQUIRED_TASKS.length} · Aprueba con ${PASSING_SCORE}.`,
        `Score: ${score}/100 · Tasks: ${done}/${REQUIRED_TASKS.length} · Pass with ${PASSING_SCORE}.`));
  }

  function createTask(taskId) {
    const onScore = (score) => {
      course.recordScore(topic.id, taskId, score);
      refresh();
    };
    const create = EXTRA_TASKS[taskId] ?? quizTask;
    const onMistakes = (mistakes) => {
      review.record(topic.id, mistakes);
      refreshReview();
    };
    return create({ taskId, topic, speech, report, onScore, onMistakes });
  }

  refresh();
  const view = el("section", {},
    button(bi("← Temas", "← Topics"), onBack),
    el("h2", {}, bi(...topic.title)),
    summary,
    theoryView(topic, { speech, report, pronounce }),
    el("details", { open: true, className: "tasks" },
      el("summary", {}, bi("Tareas", "Tasks"), ` (${taskIds.length})`),
      el("ol", { className: "task-list" },
        ...tabs.map((tab, i) => el("li", {}, tab, panels[i])),
        el("li", {}, reviewTab, reviewPanel))));
  refreshReview();
  if (focusReview) {
    openReview();
    setTimeout(() => reviewTab.scrollIntoView(), 0);
  }
  return view;
}

Object.assign(window.App, { topicView });
})();
