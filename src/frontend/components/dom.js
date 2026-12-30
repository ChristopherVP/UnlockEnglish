"use strict";
window.App = window.App || {};

(() => {
function el(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children.filter((child) => child !== null));
  return element;
}

const button = (label, onClick, properties = {}) =>
  el("button", { type: "button", textContent: label, onclick: onClick, ...properties });

function table([head, ...rows]) {
  const toRow = (cells, tag) => el("tr", {}, ...cells.map((cell) => el(tag, {}, cell)));
  return el("div", { className: "table-wrap" },
    el("table", {},
      el("thead", {}, toRow(head, "th")),
      el("tbody", {}, ...rows.map((row) => toRow(row, "td")))));
}

Object.assign(window.App, { el, button, table });
})();
