// Types
import type { MetadataRoute } from 'next';

// Config
import { LOCALES } from '@/config/i18n';
import { SITE_URL } from '@/config/site';

/** Date of the last real change of the page content. Update it together with the content. */
const LAST_MODIFIED = new Date('2026-12-01');

const absolute = (path: string) => (path === '/' ? SITE_URL : SITE_URL + path);

/** Every language version lists all of them, the same as hreflang in <head>. */
const languages = {
  'x-default': absolute(LOCALES.en.path),
  en: absolute(LOCALES.en.path),
  uk: absolute(LOCALES.ua.path),
};

/** /sitemap.xml: one page in two languages. Anchors (#skills) are the same page, so they aren't listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(LOCALES).map(({ path }) => ({
    url: absolute(path),
    lastModified: LAST_MODIFIED,
    alternates: { languages },
  }));
}
