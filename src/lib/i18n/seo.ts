import { localePath, type Locale } from './locale';

export const siteUrl = 'https://adhityabaguswicaksono.github.io/';

export function pageUrl(locale: Locale) {
  return new URL(localePath(locale), siteUrl).href;
}

export function socialImageUrl(locale: Locale) {
  return new URL(locale === 'id' ? 'og-portfolio-id.png' : 'og-portfolio.png', siteUrl).href;
}

export const openGraphLocale: Record<Locale, string> = {
  en: 'en_US',
  id: 'id_ID'
};
