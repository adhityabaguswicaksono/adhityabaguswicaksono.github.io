import { getContext, setContext } from 'svelte';
import type { Locale } from './locale';
import { messages } from './messages';

const key = Symbol('portfolio-i18n');

export function provideI18n(getLocale: () => Locale) {
  setContext(key, {
    get locale() { return getLocale(); },
    get messages() { return messages[getLocale()]; }
  });
}

export function useI18n() {
  return getContext<{ readonly locale: Locale; readonly messages: (typeof messages)[Locale] }>(key);
}

export function formatProjectLabel(template: string, title: string) {
  return template.replace('{title}', title);
}

export function formatMonth(value: string, locale: Locale) {
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: 'short', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
