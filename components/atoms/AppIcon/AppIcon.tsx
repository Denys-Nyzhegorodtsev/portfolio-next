// Libraries
import { ICONS } from '@/lib/icons';

// Types
import type { AppIconProps } from './AppIcon.types';

export function AppIcon({ name, size = 18, className }: AppIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
