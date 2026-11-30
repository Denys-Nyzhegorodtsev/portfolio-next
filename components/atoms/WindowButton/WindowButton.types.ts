// Types
import type { ComponentProps } from 'react';
import type { WindowAction } from '@/lib/windowColors';

export interface WindowButtonProps extends ComponentProps<'button'> {
  action: WindowAction;
  label: string;
}
