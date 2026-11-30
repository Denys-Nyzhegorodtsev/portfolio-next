// Types
import type { ReactNode } from 'react';
import type { IconName } from '@/lib/icons';

export interface ContactCardProps {
  icon: IconName;
  label: string;
  value: ReactNode;
  /** Makes the whole card a link that opens in a new tab */
  href?: string;
  /** Spans the whole row */
  wide?: boolean;
  /** Buttons on the right */
  action?: ReactNode;
}
