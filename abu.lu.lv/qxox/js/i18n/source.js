// Supported languages.
//
// English is the base language and MUST stay first. The order of this list
// defines the order of strings in every entry of translations.js, e.g.
//
//   title: ["Quantum Tic-Tac-Toe", "Kvantiskais Tic-Tac-Toe", "Kuantum Tic-Tac-Toe"],
//            ^ en                   ^ lv                       ^ tr
//
// To add a language:
//   1. Append it to the end of this list.
//   2. Append the translated string to the end of each array in translations.js.
// Any entry without a string for the language falls back to English.
export const languages = [
  { code: "en", name: "English" },
  { code: "lv", name: "Latviešu" },
  { code: "tr", name: "Türkçe" },
];

export const BASE_LANGUAGE = languages[0].code;
