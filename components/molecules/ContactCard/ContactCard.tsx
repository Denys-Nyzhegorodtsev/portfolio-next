// Libraries
import { cx } from '@/lib/cx';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';

// Types
import type { ReactNode } from 'react';
import type { IconName } from '@/lib/icons';

// Styles
import styles from './ContactCard.module.scss';

interface Props {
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

/** Icon, label and value in a bordered row. */
export function ContactCard({ icon, label, value, href, wide, action }: Props) {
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
    <a className={className} href={href} target="_blank" rel="noopener">
      {content}
    </a>
  );
}
