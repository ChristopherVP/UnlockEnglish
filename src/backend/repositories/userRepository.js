"use strict";
window.App = window.App || {};

(() => {
const KEY = "peldano.users";

class UserRepository {
  constructor(store) {
    this.store = store;
  }

  all() {
    return this.store.read(KEY, []);
  }

  find(username) {
    return this.all().find((user) => user.username === username) ?? null;
  }

  findByCedula(cedula) {
    return this.all().find((user) => user.cedula === cedula) ?? null;
  }

  add(user) {
    this.store.write(KEY, [...this.all(), user]);
  }

  update(changed) {
    this.store.write(KEY, this.all().map((user) => (user.username === changed.username ? changed : user)));
  }
}

Object.assign(window.App, { UserRepository });
})();
