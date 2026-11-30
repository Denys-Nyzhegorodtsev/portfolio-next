// Libraries
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { ComponentProps, ReactNode } from 'react';

// Styles
import styles from './MagneticButton.module.scss';

type Props = {
  /** Makes it a link */
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<'button'>, 'type' | 'className'>;

export function MagneticButton({ href, variant = 'ghost', external, children, ...rest }: Props) {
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

  if (href) {
    return (
      <a {...shared} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...shared} {...rest}>
      {content}
    </button>
  );
}
