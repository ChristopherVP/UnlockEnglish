"use strict";
window.App = window.App || {};

(() => {
const { PASSING_SCORE, REQUIRED_TASKS } = window.App;
const { button, el } = window.App;
const { quizTask } = window.App;
const { speakingTask } = window.App;
const { theoryView } = window.App;

const TASK_LABELS = {
  fill: "Completar", truefalse: "Verdadero o falso", choice: "Opción múltiple",
  error: "Encontrar el error", listening: "Listening", speaking: "Hablar (opcional)",
};

function topicView({ topic, course, speech, report, pronounce, onBack }) {
  const summary = el("p", { className: "result", role: "status" });
  const panel = el("div", { role: "tabpanel", hidden: true });
  const toggle = button("Ocultar tarea", () => setVisible(panel.hidden), { hidden: true });

  function setVisible(visible) {
    panel.hidden = !visible;
    toggle.textContent = visible ? "Ocultar tarea" : "Mostrar tarea";
  }

  const tabs = Object.keys(TASK_LABELS).map((taskId) =>
    button(TASK_LABELS[taskId], () => openTask(taskId), { role: "tab", ariaSelected: "false" }));

  function refresh() {
    const scores = course.taskScores(topic.id);
    Object.keys(TASK_LABELS).forEach((taskId, i) => {
      const score = scores[taskId];
      tabs[i].textContent = score === undefined ? TASK_LABELS[taskId] : `${TASK_LABELS[taskId]} · ${score}`;
    });
    const { score, passed } = course.status(topic.id);
    const done = REQUIRED_TASKS.filter((task) => scores[task] !== undefined).length;
    summary.textContent = passed
      ? `Tema aprobado con ${score}/100. Ya se desbloqueó el siguiente.`
      : `Nota: ${score}/100 · Tareas: ${done}/${REQUIRED_TASKS.length} · Aprueba con ${PASSING_SCORE}.`;
  }

  function createTask(taskId) {
    if (taskId === "speaking") return speakingTask({ items: topic.examples, speech, report });
    const items = taskId === "listening" ? topic.examples : topic.tasks[taskId];
    const onScore = (score) => {
      course.recordScore(topic.id, taskId, score);
      refresh();
    };
    return quizTask({ taskId, items, speech, report, onScore });
  }

  function openTask(taskId) {
    tabs.forEach((tab, i) => tab.setAttribute("aria-selected", String(Object.keys(TASK_LABELS)[i] === taskId)));
    panel.replaceChildren(createTask(taskId));
    toggle.hidden = false;
    setVisible(true);
  }

  refresh();
  return el("section", {},
    button("← Temas", onBack),
    el("h2", { textContent: topic.title }),
    summary,
    theoryView(topic, { speech, report, pronounce }),
    el("h3", { textContent: "Tareas" }),
    el("div", { role: "tablist", className: "actions" }, ...tabs),
    toggle,
    panel);
}

Object.assign(window.App, { topicView });
})();
