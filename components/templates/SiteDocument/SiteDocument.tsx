// Libraries
import { THEME_SCRIPT } from '@/lib/theme';

// Config
import { LOCALES } from '@/config/i18n';

// Types
import type { SiteDocumentProps } from './SiteDocument.types';

// Styles
import { fontVariables } from '@/styles/fonts';
import '@/styles/tokens.scss';
import '@/styles/base.scss';

/** <html> and <body> of one language: fonts, theme and global styles. */
export function SiteDocument({ locale, children }: SiteDocumentProps) {
  return (
    // the theme script adds a class to <html> before React hydrates it
    <html lang={LOCALES[locale].language} className={fontVariables} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- the rule doesn't see that this is a root layout */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
