'use client';

import type { ComponentProps, ReactNode } from 'react';
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cx } from '@/lib/cx';
import s from './MagneticButton.module.scss';

type Props = {
  /** Makes it a link */
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<'button'>, 'type' | 'className'>;

export function MagneticButton({ href, variant = 'ghost', external, children, ...rest }: Props) {
  const magnet = useMagnetic();
  const shared = {
    className: cx(s.btn, variant === 'primary' && s.primary),
    'data-inspect': 'button',
    ...magnet,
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
