"use strict";
window.App = window.App || {};

(() => {
const KEY = "peldano.users";

class UserRepository {
  constructor(store) {
    this.store = store;
  }

  find(username) {
    return this.store.read(KEY, []).find((user) => user.username === username) ?? null;
  }

  add(user) {
    this.store.write(KEY, [...this.store.read(KEY, []), user]);
  }
}

Object.assign(window.App, { UserRepository });
})();
