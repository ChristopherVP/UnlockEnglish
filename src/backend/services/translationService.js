"use strict";
window.App = window.App || {};

(() => {
const { dictionary, pronounce, wordsIn } = window.App;
const API = "https://api.mymemory.translated.net/get";
const MAX_BYTES = 500;

class TranslationService {
  constructor(request) {
    this.request = request;
  }

  async translate(text, from, to) {
    const clean = text.trim();
    if (!clean) throw new Error("Escribe o dicta un texto para traducir.");
    if (new TextEncoder().encode(clean).length > MAX_BYTES) throw new Error("El texto es demasiado largo.");
    if (/^\p{L}$/u.test(clean)) return clean.toUpperCase();
    const entry = from === "en" ? dictionary[clean.toLowerCase()] : null;
    return entry ? entry[0] : this.translateOnline(clean, from, to);
  }

  async translateOnline(text, from, to) {
    let data;
    try {
      const response = await this.request(`${API}?q=${encodeURIComponent(text)}&langpair=${from}|${to}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      data = await response.json();
    } catch (error) {
      console.error("Fallo del traductor:", error);
      throw new Error("No se pudo conectar con el traductor. Revisa tu internet.");
    }
    if (Number(data.responseStatus) !== 200) throw new Error("El traductor no está disponible por ahora. Inténtalo más tarde.");
    return data.responseData.translatedText;
  }
}

function knownPronunciation(english) {
  const words = wordsIn(english);
  return words.length > 0 && words.every((word) => dictionary[word]) ? pronounce(english) : "";
}

Object.assign(window.App, { TranslationService, knownPronunciation });
})();
