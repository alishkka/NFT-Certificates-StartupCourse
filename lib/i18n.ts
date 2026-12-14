import { useSyncExternalStore } from "react";

export type Lang = "ru" | "en";

const KEY = "nft-certificates-lang";
const listeners = new Set<() => void>();
let current: Lang | undefined;

/** The visitor's own choice first, otherwise Russian for Russian and Kazakh browsers. */
function read(): Lang {
  if (current) return current;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // storage can be blocked; fall back to the browser language
  }
  current = saved === "ru" || saved === "en" ? saved : /^(ru|kk)/i.test(navigator.language) ? "ru" : "en";
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // the choice then lasts until the page is closed
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => void listeners.delete(notify);
};

export function useLang() {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => "en");
  return { lang, t: (en: string, ru: string) => (lang === "ru" ? ru : en) };
}
