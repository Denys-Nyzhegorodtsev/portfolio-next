// Types
import type { ComponentProps, ReactNode } from 'react';

export interface MagneticButtonProps extends Omit<ComponentProps<'button'>, 'type' | 'className'> {
  /** Makes it a link */
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  children: ReactNode;
}
