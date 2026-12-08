import { createContext, useContext, useEffect, useMemo, useState } from "react";
import ptBR from "@/i18n/pt-BR.json";
import enUS from "@/i18n/en-US.json";

type Language = "pt" | "en";
type Dictionary = typeof ptBR;
type TranslationValue = string | Record<string, unknown> | unknown[];

const dictionaries: Record<Language, Dictionary> = { pt: ptBR, en: enUS };
const STORAGE_KEY = "visionlabs-language";

function readPath(dictionary: Dictionary, path: string): TranslationValue | undefined {
  return path.split(".").reduce<TranslationValue | undefined>((value, key) => {
    if (value && typeof value === "object" && !Array.isArray(value) && key in value) {
      return (value as Record<string, unknown>)[key] as TranslationValue;
    }
    if (Array.isArray(value) && /^\d+$/.test(key)) return value[Number(key)] as TranslationValue;
    return undefined;
  }, dictionary);
}

function interpolate(value: string, params?: Record<string, string | number>) {
  return value.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(params?.[key] ?? `{{${key}}}`));
}

export type I18nContextValue = {
  language: Language;
  locale: "pt-BR" | "en-US";
  setLanguage: (language: Language) => void;
  t: (path: string, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "pt";
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt";
  });

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en-US";
  }, [language]);

  const value = useMemo<I18nContextValue>(() => ({
    language,
    locale: language === "pt" ? "pt-BR" : "en-US",
    setLanguage,
    t: (path, params) => {
      const translated = readPath(dictionaries[language], path);
      return typeof translated === "string" ? interpolate(translated, params) : path;
    },
  }), [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
