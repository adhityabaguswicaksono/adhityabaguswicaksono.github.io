export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];

export function localeFromPath(pathname: string): Locale {
  return pathname === '/id' || pathname.startsWith('/id/') ? 'id' : 'en';
}

export function localePath(locale: Locale): '/' | '/id/' {
  return locale === 'id' ? '/id/' : '/';
}
