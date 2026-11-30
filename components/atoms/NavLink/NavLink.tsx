// Components
import { SectionLink } from '@/components/atoms/SectionLink/SectionLink';

// Types
import type { NavLinkProps } from './NavLink.types';

// Styles
import styles from './NavLink.module.scss';

export function NavLink({ href, label }: NavLinkProps) {
  return (
    <SectionLink className={styles.navLink} href={href}>
      {label}
    </SectionLink>
  );
}
