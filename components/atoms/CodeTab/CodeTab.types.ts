// Types
import type { ComponentProps } from 'react';

export interface CodeTabProps extends ComponentProps<'button'> {
  label: string;
  selected?: boolean;
}
