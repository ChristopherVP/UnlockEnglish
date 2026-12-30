"use strict";
window.App = window.App || {};

(() => {
const PASSING_SCORE = 70;
const REQUIRED_TASKS = ["fill", "truefalse", "choice", "error", "listening"];

/** Promedio de las tareas obligatorias; una tarea sin hacer vale 0. */
function topicScore(scores = {}) {
  const total = REQUIRED_TASKS.reduce((sum, task) => sum + (scores[task] ?? 0), 0);
  return Math.floor(total / REQUIRED_TASKS.length);
}

const isTopicPassed = (scores = {}) =>
  REQUIRED_TASKS.every((task) => scores[task] !== undefined) && topicScore(scores) >= PASSING_SCORE;

/** Un tema se abre solo si todos los anteriores están aprobados. */
function isUnlocked(topics, progress, topicId) {
  const index = topics.findIndex((topic) => topic.id === topicId);
  if (index < 0) return false;
  return topics.slice(0, index).every((topic) => isTopicPassed(progress[topic.id]));
}

Object.assign(window.App, { PASSING_SCORE, REQUIRED_TASKS, topicScore, isTopicPassed, isUnlocked });
})();
