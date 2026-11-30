// Styles
import styles from './NavLink.module.scss';

export function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a className={styles.navLink} href={href}>
      {label}
    </a>
  );
}
