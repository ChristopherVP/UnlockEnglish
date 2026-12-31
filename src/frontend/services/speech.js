"use strict";
window.App = window.App || {};

(() => {
const NAMES = "ay bee see dee ee eff gee aitch eye jay kay ell em en oh pee cue are ess tee you vee double-you ex why zee".split(" ");
const MIC_ERRORS = {
  "not-allowed": "Permite el micrófono en tu navegador para poder escucharte.",
  "audio-capture": "No se detecta ningún micrófono.",
  network: "El reconocimiento de voz necesita internet.",
  "no-speech": "No escuché nada. Inténtalo otra vez.",
};

function speakable(text) {
  const words = text.match(/\p{L}+('\p{L}+)?/gu) ?? [];
  const spelled = words.length > 0 && words.every((word) => /^[a-z]$/i.test(word));
  return spelled ? `${words.map((word) => NAMES[word.toLowerCase().charCodeAt(0) - 97]).join(". ")}.` : text;
}

function pickVoice(voices, lang) {
  const prefix = lang.slice(0, 2);
  const score = (voice) => (voice.lang.replace("_", "-") === lang ? 2 : 0) + (/google|natural/i.test(voice.name) ? 1 : 0);
  const [best] = voices.filter((voice) => voice.lang.startsWith(prefix)).sort((a, b) => score(b) - score(a));
  if (!best && prefix === "en" && voices.length > 0) throw new Error("Instala una voz en inglés en tu dispositivo para escuchar el audio.");
  return best ?? null;
}

class SpeechService {
  constructor(browser) {
    this.browser = browser;
  }

  speak(text, rate, onError, { lang = "en-US", onEnd = () => {} } = {}) {
    const { speechSynthesis, SpeechSynthesisUtterance } = this.browser;
    if (!speechSynthesis) throw new Error("Tu navegador no permite audio. Usa Chrome o Edge.");
    const voice = pickVoice(speechSynthesis.getVoices(), lang);
    const utterance = new SpeechSynthesisUtterance(lang.startsWith("en") ? speakable(text) : text);
    Object.assign(utterance, { lang, rate, voice });
    utterance.onend = onEnd;
    utterance.onerror = ({ error }) => {
      onEnd();
      if (!["interrupted", "canceled"].includes(error)) onError(`No se pudo reproducir (${error}).`);
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }

  stop() {
    this.browser.speechSynthesis?.cancel();
  }

  listen(lang = "en-US", onState = () => {}) {
    const Recognition = this.browser.SpeechRecognition ?? this.browser.webkitSpeechRecognition;
    if (!Recognition) return Promise.reject(new Error("Tu navegador no reconoce voz. Usa Chrome o Edge."));
    this.stop();
    return new Promise((resolve, reject) => {
      const recognition = new Recognition();
      let heard = "";
      Object.assign(recognition, { lang, interimResults: true });
      recognition.onaudiostart = () => onState("ready");
      recognition.onspeechstart = () => onState("hearing");
      recognition.onresult = ({ results }) => {
        heard = [...results].map((result) => result[0].transcript).join(" ").trim();
        onState("hearing", heard);
      };
      recognition.onerror = ({ error }) => reject(new Error(MIC_ERRORS[error] ?? `No se pudo usar el micrófono (${error}).`));
      recognition.onend = () => {
        onState("off");
        if (heard) resolve(heard);
        else reject(new Error(MIC_ERRORS["no-speech"]));
      };
      recognition.start();
    });
  }
}

Object.assign(window.App, { SpeechService });
})();
