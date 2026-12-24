import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  foodLabel,
  formatNumber,
  isLocale,
  locales,
  menuLabel,
  stationLabel,
  translate,
} from "../lib/locale";

const LocaleContext = createContext(null);

export default function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isLocale(saved)) setLocaleState(saved);
    } catch {}
    setPreferenceLoaded(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    if (!preferenceLoaded) return;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {}
  }, [locale, preferenceLoaded]);

  const setLocale = useCallback((next) => {
    if (isLocale(next)) setLocaleState(next);
  }, []);
  const t = useCallback(
    (key, values) => translate(locale, key, values),
    [locale],
  );
  const value = useMemo(
    () => ({
      locale,
      locales,
      setLocale,
      t,
      formatNumber: (value) => formatNumber(locale, value),
      foodLabel: (id, fallback) => foodLabel(locale, id, fallback),
      menuLabel: (id, fallback) => menuLabel(locale, id, fallback),
      stationLabel: (id, fallback) => stationLabel(locale, id, fallback),
    }),
    [locale, setLocale, t],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
