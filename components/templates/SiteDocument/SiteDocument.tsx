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
      <body>
        {/* Not in <head>: Netlify adds a line break and a comment there. React then can't match
            the tag, renders the page anew and drops the theme class. Here it still runs before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
