"use strict";
window.App = window.App || {};

(() => {
/** Único punto que conoce el almacenamiento. Cambiarlo por una API no afecta al resto. */
class JsonStore {
  constructor(storage) {
    this.storage = storage;
  }

  read(key, fallback) {
    const raw = this.storage.getItem(key);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw new Error(`Los datos guardados en "${key}" están dañados.`, { cause: error });
    }
  }

  write(key, value) {
    try {
      this.storage.setItem(key, JSON.stringify(value));
    } catch (error) {
      throw new Error("No se pudo guardar. Revisa el almacenamiento del navegador.", { cause: error });
    }
  }
}

Object.assign(window.App, { JsonStore });
})();
