
import { sourceStrings } from "./source.js";
import { translations } from "./translations.js";

const LANGUAGE_KEY = "qxox_language";
const SUPPORTED_LANGUAGES = ["en", "lv", "tr"];

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : "en";
  } catch (error) {
    return "en";
  }
}

let currentLanguage = loadLanguage();

function getByPath(object, path) {
  return path.split(".").reduce((value, key) => {
    return value?.[key];
  }, object);
}

function formatText(text, params) {
  for (const [name, value] of Object.entries(params)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) {
    language = "en";
  }

  currentLanguage = language;

  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    // Language switching still works for this page.
  }

  document.documentElement.lang = language;

  applyTranslations();

  document.dispatchEvent(
    new Event("qxox:languagechange")
  );
}

export function t(key, params = {}) {
  let text;

  if (currentLanguage !== "en") {
    text = getByPath(translations[currentLanguage], key);
  }

  if (typeof text !== "string") {
    text = getByPath(sourceStrings, key);
  }

  if (typeof text !== "string") {
    console.warn(`Missing translation key: ${key}`);
    return key;
  }

  return formatText(text, params);
}

// Always return the original English text for saved game data.
export function tSource(key, params = {}) {
  const text = getByPath(sourceStrings, key);

  if (typeof text !== "string") {
    console.warn(`Missing source translation key: ${key}`);
    return key;
  }

  return formatText(text, params);
}

export function applyTranslations() {
  document.documentElement.lang = currentLanguage;

  const selector = document.getElementById("languageSelect");

  if (selector) {
    selector.value = currentLanguage;
    selector.onchange = () => {
      setLanguage(selector.value);
    };
  }

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
}
