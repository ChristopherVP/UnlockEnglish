"use strict";
window.App = window.App || {};

window.App.a2 = {
  id: "a2",
  title: ["Nivel A2", "Level A2"],
  topics: window.App.createTopics(window.App.a2Sources, window.App.dictionary,
    window.App.a1.topics.flatMap((item) => item.vocabulary.map((word) => word.en))),
};
