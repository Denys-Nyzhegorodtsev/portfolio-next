// Libraries
import Link from 'next/link';
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { ContactCardProps } from './ContactCard.types';

// Styles
import styles from './ContactCard.module.scss';

/** Icon, label and value in a bordered row. */
export function ContactCard({ icon, label, value, href, wide, action }: ContactCardProps) {
  const className = cx(styles.card, wide && styles.wide);
  const content = (
    <>
      <AppIcon className={styles.icon} name={icon} size={22} />
      <div className={styles.text}>
        <small className={styles.label}>{label}</small>
        <span className={styles.value}>{value}</span>
      </div>
      {action}
    </>
  );

  if (!href) return <div className={className}>{content}</div>;
  return (
    <Link className={className} href={href} target="_blank" rel="noopener">
      {content}
    </Link>
  );
}
