"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translations, type Locale, type Translations } from "@/lib/translations";

const STORAGE_KEY = "victory-digital-locale";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

let memoryLocale: Locale | null = null;
const listeners = new Set<() => void>();

function readLocaleFromBrowser(): Locale {
  if (typeof window === "undefined") return "en";
  if (memoryLocale) return memoryLocale;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "tr") return stored;
  } catch {}
  // Ziyaretçilerin çoğu yurt dışından (cold email): tarayıcı Türkçe değilse İngilizce aç.
  return navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => listeners.delete(listener);
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      memoryLocale = e.newValue === "tr" || e.newValue === "en" ? e.newValue : null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocaleFromBrowser, getServerSnapshot);

  const setLocale = useCallback((next: Locale) => {
    memoryLocale = next;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      document.documentElement.lang = next === "tr" ? "tr" : "en";
    }
    listeners.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "tr" ? "tr" : "en";
  }, [locale]);

  const t = translations[locale];

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
