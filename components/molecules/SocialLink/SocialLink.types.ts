// Types
import type { IconName } from '@/lib/icons';

export interface SocialLinkProps {
  icon: IconName;
  label: string;
  href: string;
  title?: string;
  external?: boolean;
}
