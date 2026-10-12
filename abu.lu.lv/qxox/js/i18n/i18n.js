import { sourceStrings } from "./source.js";

function getByPath(object, path) {
  return path.split(",").reduce((value, key) => {
    return value?.[key];
  }, object);
}

export function t(key, params = {}) {
  let text = getByPath(sourceStrings, key);

  if (text === undefined) {
    console.warn(`Missing translation key: ${key}`);
    return key;
  }

  for (const [name, value] of Object.entries(params)) {
    text = text.replaceAll(`{${name}}`, value);
  }

  return text;
}

export function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
}
