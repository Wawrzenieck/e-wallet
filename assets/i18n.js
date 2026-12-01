"use strict";

const { t, locale, languageChoice, languageNames, setLanguageChoice, restoreLanguagePage } = (() => {
  const preferenceKey = "ewallet-language-v1";
  const returnKey = "ewallet-language-return";
  const languages = { "pt-BR":"Português (Brasil)", en:"English", es:"Español" };
  const bridge = window.AndroidFiles;
  const load = key => {
    try { return localStorage.getItem(key); }
    catch { return null; }
  };
  const nativePreference = typeof bridge?.languageChoice === "function" ? bridge.languageChoice() : load(preferenceKey);
  const choice = Object.hasOwn(languages,nativePreference) ? nativePreference : "system";
  const device = (typeof bridge?.deviceLanguage === "function" && bridge.deviceLanguage()) || navigator.language || "en";
  const candidate = choice === "system" ? device : choice;
  const code = candidate.toLowerCase().split("-")[0];
  const selected = ["pt","en","es"].includes(code) ? candidate : "en";
  const language = selected.split("-")[0].toLowerCase();
  const catalog = window.ewalletTranslations[language] || {};
  const translate = (text, vars = {}) => {
    const message = Object.hasOwn(catalog,text) ? catalog[text] : text;
    return message.replaceAll(/\{([a-z]+)\}/g, (token, name) => Object.hasOwn(vars,name) ? String(vars[name]) : token);
  };
  const apply = value => {
    if (value !== "system" && !Object.hasOwn(languages,value)) return false;
    try {
      localStorage.setItem(returnKey,"settings");
      if (typeof bridge?.setLanguageChoice === "function") bridge.setLanguageChoice(value);
      else {
        localStorage.setItem(preferenceKey,value);
        location.reload();
      }
      return true;
    } catch {
      return false;
    }
  };
  const restorePage = () => {
    const page = load(returnKey);
    try { localStorage.removeItem(returnKey); } catch {}
    return page === "settings" ? page : "home";
  };
  document.documentElement.lang = selected;
  document.querySelectorAll("[data-text]").forEach(element => { element.textContent = translate(element.dataset.text); });
  document.querySelectorAll("[data-accessible-name]").forEach(element => {
    element.setAttribute("aria-label",translate(element.dataset.accessibleName));
  });
  return { t:translate, locale:selected, languageChoice:choice, languageNames:languages, setLanguageChoice:apply, restoreLanguagePage:restorePage };
})();
