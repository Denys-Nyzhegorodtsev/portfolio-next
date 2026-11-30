import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/templates/SiteDocument/SiteDocument';
import { siteMetadata, siteViewport } from '@/lib/metadata';

export const metadata = siteMetadata('ua');
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="ua">{children}</SiteDocument>;
}
