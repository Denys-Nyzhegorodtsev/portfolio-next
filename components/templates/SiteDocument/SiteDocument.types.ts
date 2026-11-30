// Types
import type { ReactNode } from 'react';
import type { Locale } from '@/config/i18n';

export interface SiteDocumentProps {
  locale: Locale;
  children: ReactNode;
}
