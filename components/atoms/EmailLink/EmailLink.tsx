// Styles
import styles from './EmailLink.module.scss';

export function EmailLink({ email }: { email: string }) {
  const [user, domain] = email.split('@');

  // if it must wrap (very narrow phones), wrap after the @
  return (
    <a className={styles.email} href={`mailto:${email}`}>
      {user}@<wbr />
      {domain}
    </a>
  );
}
