import type { ReactNode } from 'react';
import { LOCALES, type Locale } from '@/config/i18n';
import { THEME_SCRIPT } from '@/lib/theme';
import { fontVariables } from '@/styles/fonts';
import '@/styles/tokens.scss';
import '@/styles/base.scss';

/** <html> and <body> of one language: fonts, theme and global styles. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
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
