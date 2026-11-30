import s from './NavLink.module.scss';

export function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a className={s.navLink} href={href}>
      {label}
    </a>
  );
}
