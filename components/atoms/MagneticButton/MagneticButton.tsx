// Libraries
import Link from 'next/link';
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { SectionLink } from '@/components/atoms/SectionLink/SectionLink';

// Types
import type { SectionLinkProps } from '@/components/atoms/SectionLink/SectionLink.types';
import type { MagneticButtonProps } from './MagneticButton.types';

// Styles
import styles from './MagneticButton.module.scss';

const isSection = (href?: string): href is SectionLinkProps['href'] => !!href?.startsWith('#');

export function MagneticButton({ href, variant = 'ghost', external, children, ...rest }: MagneticButtonProps) {
  const shared = {
    className: cx(styles.btn, variant === 'primary' && styles.primary),
    'data-inspect': 'button',
  };
  const content = (
    <>
      {children}
      {variant === 'primary' && <AppIcon name="arrowRight" />}
    </>
  );

  if (isSection(href)) {
    return (
      <SectionLink {...shared} href={href}>
        {content}
      </SectionLink>
    );
  }
  if (href) {
    return (
      <Link {...shared} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" {...shared} {...rest}>
      {content}
    </button>
  );
}
