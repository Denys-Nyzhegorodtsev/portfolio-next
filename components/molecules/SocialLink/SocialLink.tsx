// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { SocialLinkProps } from './SocialLink.types';

// Styles
import styles from './SocialLink.module.scss';

export function SocialLink({ icon, label, href, title, external }: SocialLinkProps) {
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
