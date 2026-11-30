// Libraries
import { siteMetadata, siteViewport } from '@/lib/metadata';

// Components
import { SiteDocument } from '@/components/templates/SiteDocument/SiteDocument';

// Types
import type { ReactNode } from 'react';

export const metadata = siteMetadata('ua');
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="ua">{children}</SiteDocument>;
}
