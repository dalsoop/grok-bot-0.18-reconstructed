import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import {
  CATALOGS,
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_STORAGE_KEY,
  type Locale,
  type MessageTree
} from "./catalog";

export type { Locale } from "./catalog";
export { DEFAULT_LOCALE, LOCALES, LOCALE_STORAGE_KEY } from "./catalog";

export type TranslateVars = Record<string, string | number>;
export type TranslateFn = (key: string, fallback?: string, vars?: TranslateVars) => string;

const listeners = new Set<() => void>();
let currentLocale: Locale = detectLocale();

function isLocale(value: unknown): value is Locale {
  return value === "ko" || value === "en";
}

export function detectLocale(): Locale {
  if (typeof localStorage !== "undefined") {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  }
  const language = typeof navigator !== "undefined" ? navigator.language : "";
  return language.toLowerCase().startsWith("en") ? "en" : DEFAULT_LOCALE;
}

function lookup(tree: MessageTree, key: string): string | undefined {
  const parts = key.split(".");
  let cursor: string | MessageTree | undefined = tree;
  for (const part of parts) {
    if (cursor == null || typeof cursor === "string") return undefined;
    cursor = cursor[part];
  }
  return typeof cursor === "string" ? cursor : undefined;
}

function interpolate(template: string, vars?: TranslateVars): string {
  if (vars == null) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name];
    return value == null ? match : String(value);
  });
}

export function getLocale(): Locale {
  return currentLocale;
}

export function t(key: string, fallback?: string, vars?: TranslateVars): string {
  const resolved = lookup(CATALOGS[currentLocale], key)
    ?? lookup(CATALOGS.en, key)
    ?? fallback
    ?? key;
  return interpolate(resolved, vars);
}

export function setLocale(next: Locale): void {
  if (!isLocale(next) || next === currentLocale) {
    if (isLocale(next) && typeof localStorage !== "undefined") {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    }
    if (next === currentLocale) return;
  }
  currentLocale = next;
  if (typeof localStorage !== "undefined") localStorage.setItem(LOCALE_STORAGE_KEY, next);
  if (typeof document !== "undefined") document.documentElement.lang = next;
  for (const listener of listeners) listener();
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export interface I18nValue {
  locale: Locale;
  setLocale(locale: Locale): void;
  t: TranslateFn;
}

const I18nContext = createContext<I18nValue>({
  locale: currentLocale,
  setLocale,
  t
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(currentLocale);
  useEffect(() => subscribeLocale(() => setLocaleState(getLocale())), []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t("app.title");
  }, [locale]);
  const value = useMemo<I18nValue>(() => ({
    locale,
    setLocale,
    t
  }), [locale]);
  return createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}

export function collectKeys(tree: MessageTree, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [name, value] of Object.entries(tree)) {
    const key = prefix.length === 0 ? name : `${prefix}.${name}`;
    if (typeof value === "string") keys.push(key);
    else keys.push(...collectKeys(value, key));
  }
  return keys;
}
