import { languages, BASE_LANGUAGE } from "./source.js";
import { translations } from "./translations.js";

const LANGUAGE_KEY = "qxox_language";
const LANGUAGE_CODES = languages.map(language => language.code);

function isSupported(language) {
  return LANGUAGE_CODES.includes(language);
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return isSupported(saved) ? saved : BASE_LANGUAGE;
  } catch (error) {
    return BASE_LANGUAGE;
  }
}

let currentLanguage = loadLanguage();

function getEntry(key) {
  const entry = key.split(".").reduce((value, part) => value?.[part], translations);
  return Array.isArray(entry) ? entry : undefined;
}

// Returns the string for `language`, falling back to the base language.
function lookup(key, language) {
  const entry = getEntry(key);

  if (!entry) {
    console.warn(`Missing translation key: ${key}`);
    return undefined;
  }

  const text = entry[LANGUAGE_CODES.indexOf(language)];
  return typeof text === "string" && text !== "" ? text : entry[0];
}

function formatText(text, params) {
  for (const [name, value] of Object.entries(params)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

// Sets text content, turning "\n" into <br> without parsing HTML.
function setText(element, text) {
  const lines = text.split("\n");
  element.textContent = lines[0];

  for (const line of lines.slice(1)) {
    element.append(document.createElement("br"), line);
  }
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(language) {
  currentLanguage = isSupported(language) ? language : BASE_LANGUAGE;

  try {
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  } catch (error) {
    // Language switching still works for this page.
  }

  applyTranslations();

  document.dispatchEvent(new Event("qxox:languagechange"));
}

export function t(key, params = {}) {
  const text = lookup(key, currentLanguage);
  return text === undefined ? key : formatText(text, params);
}

// Always return the base-language (English) text, for saved game data.
export function tSource(key, params = {}) {
  const text = lookup(key, BASE_LANGUAGE);
  return text === undefined ? key : formatText(text, params);
}

function setupLanguageSelect() {
  const selector = document.getElementById("languageSelect");

  if (!selector) {
    return;
  }

  // Build the options from source.js so new languages appear automatically.
  selector.replaceChildren(
    ...languages.map(({ code, name }) => new Option(name, code))
  );
  selector.value = currentLanguage;
  selector.onchange = () => setLanguage(selector.value);
}

export function applyTranslations() {
  document.documentElement.lang = currentLanguage;

  setupLanguageSelect();

  document.querySelectorAll("[data-i18n]").forEach(element => {
    setText(element, t(element.dataset.i18n));
  });
}
