// Config
import { LOCALES, otherLocale } from '@/config/i18n';
import { SITE_NAME, SITE_URL } from '@/config/site';

// Content
import { getContent } from '@/content';

// Types
import type { Metadata, Viewport } from 'next';
import type { Locale } from '@/config/i18n';

export const siteViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b0d14',
};

/**
 * Title, canonical, hreflang and link previews of one language.
 * The preview cards come from scripts/og/render.sh.
 */
export function siteMetadata(locale: Locale): Metadata {
  const { title, description, imageAlt } = getContent(locale).seo;
  const { path, og } = LOCALES[locale];
  const image = { url: `/og/og-${locale}.jpg`, width: 1200, height: 630, type: 'image/jpeg', alt: imageAlt };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        'x-default': LOCALES.en.path,
        en: LOCALES.en.path,
        'en-US': LOCALES.en.path,
        uk: LOCALES.ua.path,
        'uk-UA': LOCALES.ua.path,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', type: 'image/x-icon' },
        { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      ],
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      locale: og,
      alternateLocale: otherLocale(locale).og,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: imageAlt }] },
  };
}
