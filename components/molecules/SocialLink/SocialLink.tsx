// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { IconName } from '@/lib/icons';

// Styles
import styles from './SocialLink.module.scss';

interface Props {
  icon: IconName;
  label: string;
  href: string;
  title?: string;
  external?: boolean;
}

export function SocialLink({ icon, label, href, title, external }: Props) {
  return (
    <a
      className={styles.social}
      href={href}
      title={title}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      <AppIcon className={styles.icon} name={icon} />
      <span className={styles.text}>{label}</span>
    </a>
  );
}
