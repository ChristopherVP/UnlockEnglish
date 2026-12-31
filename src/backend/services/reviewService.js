"use strict";
window.App = window.App || {};

(() => {
class ReviewService {
  constructor(store, username) {
    this.store = store;
    this.key = `peldano.review.${username}`;
  }

  get(topicId) {
    return this.store.read(this.key, {})[topicId] ?? { items: [], pending: false };
  }

  save(topicId, entry) {
    this.store.write(this.key, { ...this.store.read(this.key, {}), [topicId]: entry });
  }

  record(topicId, mistakes) {
    if (mistakes.length === 0) return;
    const { items, pending } = this.get(topicId);
    const unique = new Map([...(pending ? items : []), ...mistakes].map((item) => [`${item.text}|${item.clue}|${item.answer}`, item]));
    this.save(topicId, { items: [...unique.values()], pending: true });
  }

  complete(topicId) {
    this.save(topicId, { ...this.get(topicId), pending: false });
  }

  blocking(topics, targetId) {
    const target = topics.findIndex((topic) => topic.id === targetId);
    return topics.slice(0, target).find((topic) => this.get(topic.id).pending) ?? null;
  }
}

Object.assign(window.App, { ReviewService });
})();
