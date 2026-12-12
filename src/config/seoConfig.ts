export type LocaleCode =
  | 'en'
  | 'en-in'
  | 'hi'
  | 'mr'
  | 'es'
  | 'zh'
  | 'ar'
  | 'fr'
  | 'pt'
  | 'de'
  | 'id';

export interface LocaleMetaConfig {
  code: LocaleCode;
  path: string;
  htmlLang: string;
  hreflang: string;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
  nativeLabel: string;
  shortLabel: string;
  fontHref?: string;
  fontFamilyCss?: string;
}

const rawEnvSiteUrl =
  (typeof process !== 'undefined' ? process.env?.SITE_URL : undefined) ||
  (typeof import.meta !== 'undefined'
    ? (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL
    : undefined);

/**
 * Single configurable base URL for canonicals, hreflang, sitemap.xml, robots.txt, and JSON-LD.
 * Override via SITE_URL / VITE_SITE_URL environment variables or update this default string.
 */
export const SITE_URL = (rawEnvSiteUrl || 'https://googly-labs.vercel.app').replace(/\/+$/, '');

export const OG_IMAGE_PATH = '/src/assets/images/og_googlylabs_banner_1797066937495.jpg';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const BRAND_LOGO_PATH = '/assets/aistudio/IMG-20261204-WA0001_00153a3c.jpg';

export const LOCALE_CONFIGS: readonly LocaleMetaConfig[] = [
  {
    code: 'en',
    path: '/',
    htmlLang: 'en',
    hreflang: 'en',
    dir: 'ltr',
    ogLocale: 'en_US',
    nativeLabel: 'English (Global)',
    shortLabel: 'EN',
  },
  {
    code: 'en-in',
    path: '/en-in',
    htmlLang: 'en-IN',
    hreflang: 'en-IN',
    dir: 'ltr',
    ogLocale: 'en_IN',
    nativeLabel: 'India (Hinglish)',
    shortLabel: 'IN',
  },
  {
    code: 'hi',
    path: '/hi',
    htmlLang: 'hi',
    hreflang: 'hi',
    dir: 'ltr',
    ogLocale: 'hi_IN',
    nativeLabel: 'हिन्दी (Hindi)',
    shortLabel: 'HI',
    fontHref:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap',
    fontFamilyCss: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  {
    code: 'mr',
    path: '/mr',
    htmlLang: 'mr',
    hreflang: 'mr',
    dir: 'ltr',
    ogLocale: 'mr_IN',
    nativeLabel: 'मराठी (Marathi)',
    shortLabel: 'MR',
    fontHref:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap',
    fontFamilyCss: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  {
    code: 'es',
    path: '/es',
    htmlLang: 'es',
    hreflang: 'es',
    dir: 'ltr',
    ogLocale: 'es_ES',
    nativeLabel: 'Español',
    shortLabel: 'ES',
  },
  {
    code: 'zh',
    path: '/zh',
    htmlLang: 'zh-Hans',
    hreflang: 'zh-Hans',
    dir: 'ltr',
    ogLocale: 'zh_CN',
    nativeLabel: '中文 (简体)',
    shortLabel: 'ZH',
    fontHref:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
    fontFamilyCss: '"Noto Sans SC", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  {
    code: 'ar',
    path: '/ar',
    htmlLang: 'ar',
    hreflang: 'ar',
    dir: 'rtl',
    ogLocale: 'ar_AR',
    nativeLabel: 'العربية',
    shortLabel: 'AR',
    fontHref:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap',
    fontFamilyCss: '"Noto Sans Arabic", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  {
    code: 'fr',
    path: '/fr',
    htmlLang: 'fr',
    hreflang: 'fr',
    dir: 'ltr',
    ogLocale: 'fr_FR',
    nativeLabel: 'Français',
    shortLabel: 'FR',
  },
  {
    code: 'pt',
    path: '/pt',
    htmlLang: 'pt',
    hreflang: 'pt',
    dir: 'ltr',
    ogLocale: 'pt_BR',
    nativeLabel: 'Português',
    shortLabel: 'PT',
  },
  {
    code: 'de',
    path: '/de',
    htmlLang: 'de',
    hreflang: 'de',
    dir: 'ltr',
    ogLocale: 'de_DE',
    nativeLabel: 'Deutsch',
    shortLabel: 'DE',
  },
  {
    code: 'id',
    path: '/id',
    htmlLang: 'id',
    hreflang: 'id',
    dir: 'ltr',
    ogLocale: 'id_ID',
    nativeLabel: 'Bahasa Indonesia',
    shortLabel: 'ID',
  },
] as const;

export function getLocaleConfig(code: LocaleCode): LocaleMetaConfig {
  return LOCALE_CONFIGS.find((item) => item.code === code) || LOCALE_CONFIGS[0];
}

export function resolveLocaleFromPath(pathname: string): LocaleCode {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/' || normalized === '/en') return 'en';
  const found = LOCALE_CONFIGS.find((loc) => loc.path.toLowerCase() === normalized);
  return found ? found.code : 'en';
}

export function getAbsoluteLocaleUrl(code: LocaleCode): string {
  const config = getLocaleConfig(code);
  return config.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${config.path}`;
}
