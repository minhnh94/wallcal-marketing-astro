import en from './en';
import de from './de';
import fr from './fr';
import es from './es';
import ja from './ja';
import ko from './ko';
import zh from './zh';
import zhHant from './zh-hant';

// English lives at the site root so existing URLs stay unchanged; the rest get a path prefix.
export const locales = ['en', 'de', 'fr', 'es', 'ja', 'ko', 'zh', 'zh-hant'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export const localeMeta: Record<Locale, {
  label: string;
  htmlLang: string;
  ogLocale: string;
  videoLocale: 'en' | 'de' | 'ja' | 'zh';
  ogImage: string;
}> = {
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US', videoLocale: 'en', ogImage: '/my-assets/og.jpg?v=2' },
  de: { label: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE', videoLocale: 'de', ogImage: '/my-assets/og-de.jpg?v=2' },
  fr: { label: 'Français', htmlLang: 'fr', ogLocale: 'fr_FR', videoLocale: 'en', ogImage: '/my-assets/og.jpg?v=2' },
  es: { label: 'Español', htmlLang: 'es', ogLocale: 'es_ES', videoLocale: 'en', ogImage: '/my-assets/og.jpg?v=2' },
  ja: { label: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP', videoLocale: 'ja', ogImage: '/my-assets/og-ja.jpg?v=2' },
  ko: { label: '한국어', htmlLang: 'ko', ogLocale: 'ko_KR', videoLocale: 'en', ogImage: '/my-assets/og.jpg?v=2' },
  zh: { label: '简体中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN', videoLocale: 'zh', ogImage: '/my-assets/og-zh.jpg?v=2' },
  'zh-hant': { label: '繁體中文', htmlLang: 'zh-Hant', ogLocale: 'zh_TW', videoLocale: 'en', ogImage: '/my-assets/og.jpg?v=2' },
};

const dictionaries = { en, de, fr, es, ja, ko, zh, 'zh-hant': zhHant };

export function getLocale(url: URL): Locale {
  const segment = url.pathname.split('/')[1];
  return (prefixedLocales as readonly string[]).includes(segment) ? (segment as Locale) : defaultLocale;
}

export function useTranslations(url: URL) {
  return dictionaries[getLocale(url)];
}

/** Drop the locale prefix: '/de/support/' -> '/support/'. */
export function stripLocale(pathname: string): string {
  const locale = getLocale(new URL(pathname, 'https://x'));
  return locale === defaultLocale ? pathname : pathname.slice(locale.length + 1) || '/';
}

/** Point a root-relative site path at a locale: ('/#faq', 'de') -> '/de/#faq'. */
export function localizePath(path: string, locale: Locale): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Bind localizePath to the current page's locale. */
export function useLocalizePath(url: URL) {
  const locale = getLocale(url);
  return (path: string) => localizePath(path, locale);
}

export function localeStaticPaths() {
  return prefixedLocales.map((lang) => ({ params: { lang } }));
}
