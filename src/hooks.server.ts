import type { Handle } from '@sveltejs/kit/hooks';
import { localeFromPath } from '#lib/i18n/locale';

export const handle: Handle = async ({ event, resolve }) => {
  const locale = localeFromPath(event.url.pathname);
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('<html lang="en">', `<html lang="${locale}">`)
  });
};
