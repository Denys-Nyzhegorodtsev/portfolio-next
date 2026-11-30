// Libraries
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from 'next/font/google';

// The fallbacks are listed by hand: without them Next puts a metric-adjusted Arial
// first, and it takes over the Cyrillic that Bricolage Grotesque doesn't have.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bricolage',
  fallback: ['Avenir Next', 'system-ui', 'sans-serif'],
  adjustFontFallback: false,
});

const body = Geist({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist',
  fallback: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  adjustFontFallback: false,
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
  fallback: ['ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
  adjustFontFallback: false,
});

/** Class for <html>: defines the font variables tokens.scss uses. */
export const fontVariables = [display, body, mono].map((f) => f.variable).join(' ');
