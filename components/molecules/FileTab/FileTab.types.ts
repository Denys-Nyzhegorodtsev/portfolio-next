// Types
import type { ComponentProps } from 'react';

export interface FileTabProps extends ComponentProps<'button'> {
  name: string;
  selected?: boolean;
}
