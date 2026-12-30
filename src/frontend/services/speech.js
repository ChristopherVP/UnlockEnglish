"use strict";
window.App = window.App || {};

(() => {
function speakable(text) {
  const words = text.match(/[A-Za-z']+/g) ?? [];
  const spelled = words.length > 0 && words.every((word) => word.length === 1);
  return spelled ? words.join(", ").toUpperCase() : text;
}

function englishVoice(voices) {
  const normalized = (voice) => voice.lang.replace("_", "-");
  const voice = voices.find((item) => normalized(item) === "en-US") ?? voices.find((item) => normalized(item).startsWith("en"));
  if (!voice && voices.length > 0) throw new Error("Instala una voz en inglés en tu dispositivo para escuchar el audio.");
  return voice ?? null;
}

/** Adaptador de las APIs de voz del navegador. */
class SpeechService {
  constructor(browser) {
    this.browser = browser;
  }

  speak(text, rate, onError) {
    const { speechSynthesis, SpeechSynthesisUtterance } = this.browser;
    if (!speechSynthesis) throw new Error("Tu navegador no permite audio. Usa Chrome o Edge.");
    const voice = englishVoice(speechSynthesis.getVoices());
    const utterance = new SpeechSynthesisUtterance(speakable(text));
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.voice = voice;
    utterance.onerror = ({ error }) => {
      if (!["interrupted", "canceled"].includes(error)) onError(`No se pudo reproducir (${error}).`);
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }

  listen(lang = "en-US") {
    const Recognition = this.browser.SpeechRecognition ?? this.browser.webkitSpeechRecognition;
    if (!Recognition) return Promise.reject(new Error("Tu navegador no reconoce voz. Usa Chrome o Edge."));
    return new Promise((resolve, reject) => {
      const recognition = new Recognition();
      recognition.lang = lang;
      recognition.onresult = (event) => resolve(event.results[0][0].transcript);
      recognition.onerror = (event) => reject(new Error(`No se pudo usar el micrófono (${event.error}).`));
      recognition.onend = () => reject(new Error("No escuché nada. Inténtalo otra vez."));
      recognition.start();
    });
  }
}

Object.assign(window.App, { SpeechService });
})();
