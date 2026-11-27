import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS, type Lang, type TranslationKey } from './translations';

export { TRANSLATIONS, type Lang, type TranslationKey };

const STORAGE_KEY = 'solia_lang';

function isLang(value: string | null): value is Lang {
  return value === 'en' || value === 'vi';
}

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase() ?? null;
  if (isLang(queryLang)) return queryLang;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)?.toLowerCase() ?? null;
    if (isLang(stored)) return stored;
  } catch {
    // Ignore storage access failures in restricted browsing modes.
  }

  return 'en';
}

interface I18nContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'vi' : 'en'));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access failures in restricted browsing modes.
    }
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang]['meta.title'] ?? TRANSLATIONS.en['meta.title'];
    window.dispatchEvent(new CustomEvent('solia:langchange', { detail: { lang } }));
  }, [lang]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const template = TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (_, token: string) =>
        token in vars ? String(vars[token]) : `{${token}}`
      );
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
