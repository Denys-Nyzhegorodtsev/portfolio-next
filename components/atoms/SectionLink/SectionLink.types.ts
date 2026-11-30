// Types
import type Link from 'next/link';
import type { ComponentProps } from 'react';

export interface SectionLinkProps extends Omit<ComponentProps<typeof Link>, 'href' | 'onClick'> {
  /** Section on this page, e.g. "#work" */
  href: `#${string}`;
}
