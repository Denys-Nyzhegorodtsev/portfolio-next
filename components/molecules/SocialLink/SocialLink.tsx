// Libraries
import Link from 'next/link';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { SocialLinkProps } from './SocialLink.types';

// Styles
import styles from './SocialLink.module.scss';

export function SocialLink({ icon, label, href, title, external }: SocialLinkProps) {
  // mailto: links are not navigation, so they stay a plain <a>
  const Tag = external ? Link : 'a';

  return (
    <Tag
      className={styles.social}
      href={href}
      title={title}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      <AppIcon className={styles.icon} name={icon} />
      <span className={styles.text}>{label}</span>
    </Tag>
  );
}
