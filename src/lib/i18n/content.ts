import { portfolioContent } from '#lib/data/index';
import type { Locale } from './locale';

export function getPortfolioContent(locale: Locale) {
  return portfolioContent[locale];
}
