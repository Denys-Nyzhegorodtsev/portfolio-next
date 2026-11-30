// Config
import { CURRENT } from './frameworks';

/**
 * This site's public address, without a trailing slash. Canonical links,
 * hreflang and link previews are built from it. NEXT_PUBLIC_SITE_URL, set when
 * building, overrides the address in config/frameworks.ts.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || CURRENT.url!).replace(/\/$/, '');

export const SITE_NAME = 'Denys Nyzhehorodtsev';
