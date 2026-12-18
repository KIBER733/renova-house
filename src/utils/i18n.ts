import { withBase } from './url';

// Мови сайту: англійська — без префікса (/), українська — /uk/
export const locales = ['uk', 'en'] as const; // порядок — як у перемикачі (UA | EN)
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Шлях сторінки без base і мовного префікса: '/renova-house/uk/privacy/' → '/privacy/' */
export function pagePath(url: URL): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  for (const l of locales) {
    if (l !== defaultLocale && (path === `/${l}` || path.startsWith(`/${l}/`))) path = path.slice(l.length + 1);
  }
  return path || '/';
}

/** Мова сторінки за її адресою */
export function getLocale(url: URL): Locale {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  return locales.find((l) => l !== defaultLocale && (path === `/${l}` || path.startsWith(`/${l}/`))) ?? defaultLocale;
}

/** Внутрішнє посилання потрібною мовою: ('uk', '/#faq') → '/renova-house/uk/#faq' */
export const localePath = (locale: Locale, path = '/') => withBase((locale === defaultLocale ? '' : `/${locale}`) + path);
