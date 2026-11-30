// Types
import type { EmailLinkProps } from './EmailLink.types';

// Styles
import styles from './EmailLink.module.scss';

export function EmailLink({ email }: EmailLinkProps) {
  const [user, domain] = email.split('@');

  // if it must wrap (very narrow phones), wrap after the @
  return (
    // not navigation, so a plain <a> instead of <Link>
    <a className={styles.email} href={`mailto:${email}`}>
      {user}@<wbr />
      {domain}
    </a>
  );
}
