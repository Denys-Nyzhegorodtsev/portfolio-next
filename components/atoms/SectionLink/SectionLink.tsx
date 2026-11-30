'use client';

// Libraries
import Link from 'next/link';

// Types
import type { SectionLinkProps } from './SectionLink.types';

/**
 * A link to a section of this page. <Link> does not scroll when the URL already
 * has this hash, so a second click on the same item is handled here.
 */
export function SectionLink({ href, ...rest }: SectionLinkProps) {
  const scrollAgain = () => {
    if (location.hash === href) document.getElementById(href.slice(1))?.scrollIntoView();
  };

  return <Link {...rest} href={href} onClick={scrollAgain} />;
}
