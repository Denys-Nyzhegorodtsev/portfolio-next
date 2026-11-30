// Libraries
import { siteMetadata, siteViewport } from '@/lib/metadata';

// Components
import { SiteDocument } from '@/components/templates/SiteDocument/SiteDocument';

// Types
import type { RootLayoutProps } from '../layout.types';

export const metadata = siteMetadata('en');
export const viewport = siteViewport;

export default function Layout({ children }: RootLayoutProps) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
