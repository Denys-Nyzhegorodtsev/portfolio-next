// Types
import type { ComponentProps } from 'react';

export interface ArrowButtonProps extends ComponentProps<'button'> {
  direction: 'prev' | 'next';
  label: string;
}
