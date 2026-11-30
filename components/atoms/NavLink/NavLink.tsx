// Types
import type { NavLinkProps } from './NavLink.types';

// Styles
import styles from './NavLink.module.scss';

export function NavLink({ href, label }: NavLinkProps) {
  return (
    <a className={styles.navLink} href={href}>
      {label}
    </a>
  );
}
