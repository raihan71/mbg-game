import { useLocale } from './locale-provider';

export default function LanguageSwitcher() {
  const { locale, locales, setLocale, t } = useLocale();
  const current = locales.find((item) => item.code === locale) ?? locales[0];
  return (
    <label className="language-switcher">
      <span className="sr-only" aria-hidden="true">
        {current.flag}
      </span>
      <span className="sr-only">{t('language.select')}</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value)}
        aria-label={t('language.label')}>
        {locales.map((item) => (
          <option value={item.code} key={item.code}>
            {item.flag} {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
