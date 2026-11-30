import type { Locale } from '@/config/i18n';
import en from './en';
import type { Content } from './types';
import ua from './ua';

const dictionaries: Record<Locale, Content> = { en, ua };

/** All page copy for a locale. Structure lives in content/types.ts. */
export const getContent = (locale: Locale) => dictionaries[locale];
