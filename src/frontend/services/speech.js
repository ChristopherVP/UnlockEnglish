"use strict";
window.App = window.App || {};

(() => {
/** Adaptador de las APIs de voz del navegador. */
class SpeechService {
  constructor(browser) {
    this.browser = browser;
  }

  speak(text, rate, onError) {
    const { speechSynthesis, SpeechSynthesisUtterance } = this.browser;
    if (!speechSynthesis) throw new Error("Tu navegador no permite audio. Usa Chrome o Edge.");
    const utterance = new SpeechSynthesisUtterance(/^[a-z]$/.test(text) ? text.toUpperCase() : text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.voice = speechSynthesis.getVoices().find((voice) => voice.lang.startsWith("en")) ?? null;
    utterance.onerror = ({ error }) => {
      if (!["interrupted", "canceled"].includes(error)) onError(`No se pudo reproducir (${error}).`);
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }

  listen() {
    const Recognition = this.browser.SpeechRecognition ?? this.browser.webkitSpeechRecognition;
    if (!Recognition) return Promise.reject(new Error("Tu navegador no reconoce voz. Usa Chrome o Edge."));
    return new Promise((resolve, reject) => {
      const recognition = new Recognition();
      recognition.lang = "en-US";
      recognition.onresult = (event) => resolve(event.results[0][0].transcript);
      recognition.onerror = (event) => reject(new Error(`No se pudo usar el micrófono (${event.error}).`));
      recognition.onend = () => reject(new Error("No escuché nada. Inténtalo otra vez."));
      recognition.start();
    });
  }
}

Object.assign(window.App, { SpeechService });
})();
