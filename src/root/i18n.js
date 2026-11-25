// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en, uz, ru, kr, tr, ar } from "../utils/locale";

const savedLang = localStorage.getItem("locale") || "uz";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en },
      tr: { translation: tr },
      ar: { translation: ar },
      kr: { translation: kr },
    },
    lng: savedLang,
    fallbackLng: "uz",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;