"use strict";
window.App = window.App || {};

(() => {
// El orden de los <script> en index.html es el orden de desbloqueo.
window.App.a1 = {
  id: "a1",
  title: ["Nivel A1", "Level A1"],
  topics: window.App.createTopics(window.App.topicSources, window.App.dictionary),
};
})();
