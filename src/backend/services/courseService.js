"use strict";
window.App = window.App || {};

(() => {
const { isTopicPassed, isUnlocked, topicScore } = window.App;

class CourseService {
  constructor(level, progressRepository, username) {
    this.level = level;
    this.repository = progressRepository;
    this.username = username;
  }

  overview() {
    const progress = this.repository.load(this.username);
    return this.level.topics.map((topic) => ({
      topic,
      score: topicScore(progress[topic.id]),
      passed: isTopicPassed(progress[topic.id]),
      unlocked: isUnlocked(this.level.topics, progress, topic.id),
    }));
  }

  status(topicId) {
    const status = this.overview().find((entry) => entry.topic.id === topicId);
    if (!status) throw new Error("Ese tema no existe.");
    return status;
  }

  taskScores(topicId) {
    return this.repository.load(this.username)[topicId] ?? {};
  }

  /** Guarda la mejor nota: reintentar nunca te hace perder lo aprobado. */
  recordScore(topicId, taskId, score) {
    if (!this.status(topicId).unlocked) throw new Error("Primero aprueba los temas anteriores.");
    if (!Number.isInteger(score) || score < 0 || score > 100) throw new Error("Nota no válida.");
    const progress = this.repository.load(this.username);
    const scores = progress[topicId] ?? {};
    const best = Math.max(score, scores[taskId] ?? 0);
    this.repository.save(this.username, { ...progress, [topicId]: { ...scores, [taskId]: best } });
  }
}

Object.assign(window.App, { CourseService });
})();
