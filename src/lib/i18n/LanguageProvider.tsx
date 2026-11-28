"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/types";
import {
  LOCALE_CHANGE_EVENT,
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  localeCookie,
  localeDir,
} from "./locale";
import { getTranslation, type TranslationKey } from "./translations";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKey;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readClientLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
  } catch {
    // Storage can be blocked; the cookie still carries the choice.
  }

  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE}=(en|ar)`),
  );
  if (match?.[1] === "ar" || match?.[1] === "en") return match[1];
  return "en";
}

function subscribe(callback: () => void) {
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribe,
    readClientLocale,
    () => initialLocale,
  );

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
    document.cookie = localeCookie(next);
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = localeDir(locale);
    if (root.getAttribute("data-locale-pending") === locale) {
      root.removeAttribute("data-locale-pending");
    }
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: getTranslation(locale),
      dir: localeDir(locale),
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function useLocalized<T extends { en: string; ar: string }>(
  item: T,
): string {
  const { locale } = useLanguage();
  return item[locale];
}
