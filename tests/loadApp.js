/* Ejecuta los scripts en el mismo orden que index.html, sin navegador. */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

export function loadApp() {
  const window = {};
  const context = vm.createContext({ window, crypto, TextEncoder });
  const sources = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map(([, src]) => src);
  for (const src of sources.filter((path) => path !== "src/main.js")) {
    vm.runInContext(read(src), context, { filename: src });
  }
  return window.App;
}
