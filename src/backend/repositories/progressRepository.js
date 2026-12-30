"use strict";
window.App = window.App || {};

(() => {
class ProgressRepository {
  constructor(store) {
    this.store = store;
  }

  load(username) {
    return this.store.read(`peldano.progress.${username}`, {});
  }

  save(username, progress) {
    this.store.write(`peldano.progress.${username}`, progress);
  }
}

Object.assign(window.App, { ProgressRepository });
})();
