// Types
import type { Locale } from '@/config/i18n';
import type { Content } from '@/content/types';

export interface SiteNavProps {
  locale: Locale;
  content: Content;
}
