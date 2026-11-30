import { Bricolage_Grotesque, Geist, JetBrains_Mono } from 'next/font/google';

// adjustFontFallback is off: Next's metric-adjusted Arial would come before the
// fallbacks in tokens.scss and take over the Cyrillic that Bricolage lacks.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bricolage',
  adjustFontFallback: false,
});

const body = Geist({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist',
  adjustFontFallback: false,
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
  adjustFontFallback: false,
});

/** Class for <html>: defines the font variables tokens.scss uses. */
export const fontVariables = [display, body, mono].map((f) => f.variable).join(' ');
