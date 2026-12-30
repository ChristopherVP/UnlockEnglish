"use strict";
window.App = window.App || {};

(() => {
const { PASSING_SCORE, REQUIRED_TASKS } = window.App;
const { button, el } = window.App;
const { bi } = window.App;
const { quizTask } = window.App;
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

function topicView({ topic, course, speech, report, pronounce, onBack }) {
  const labels = topic.id === "evaluacion" ? { ...TASK_LABELS, writing: WRITING } : TASK_LABELS;
  const taskIds = Object.keys(labels);
  const summary = el("p", { className: "result", role: "status" });
  const panel = el("div", { role: "region", hidden: true });
  const toggle = button("", () => setVisible(panel.hidden), { hidden: true });

  function setVisible(visible) {
    panel.hidden = !visible;
    toggle.replaceChildren(visible ? bi("Ocultar tarea", "Hide task") : bi("Mostrar tarea", "Show task"));
  }

  const tabs = taskIds.map((taskId) => button("", () => openTask(taskId), { ariaPressed: "false" }));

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
    return create({ taskId, topic, speech, report, onScore });
  }

  function openTask(taskId) {
    tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(taskIds[i] === taskId)));
    panel.replaceChildren(createTask(taskId));
    toggle.hidden = false;
    setVisible(true);
  }

  refresh();
  return el("section", {},
    button(bi("← Temas", "← Topics"), onBack),
    el("h2", {}, bi(...topic.title)),
    summary,
    theoryView(topic, { speech, report, pronounce }),
    el("details", { open: true, className: "tasks" },
      el("summary", {}, bi("Tareas", "Tasks"), ` (${taskIds.length})`),
      el("ol", { className: "task-list" }, ...tabs.map((tab) => el("li", {}, tab)))),
    toggle,
    panel);
}

Object.assign(window.App, { topicView });
})();
