export type Theme = 'dark' | 'light';

const KEY = 'theme';
const LIGHT = '(prefers-color-scheme: light)';

/**
 * Runs at the top of <body>, before the first paint, so there is no flash. Dark-first, but
 * follows the system setting until the visitor picks a theme.
 */
export const THEME_SCRIPT = `(() => {
  let t;
  try { t = localStorage.getItem('${KEY}') } catch {}
  if (t !== 'dark' && t !== 'light') t = matchMedia('${LIGHT}').matches ? 'light' : 'dark';
  document.documentElement.classList.add(t);
})()`;

const apply = (theme: Theme) => {
  const { classList } = document.documentElement;
  classList.toggle('light', theme === 'light');
  classList.toggle('dark', theme === 'dark');
};

const saved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Switches to the other theme and remembers the choice. */
export function toggleTheme() {
  const next: Theme = document.documentElement.classList.contains('light') ? 'dark' : 'light';
  apply(next);
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // private mode: the choice lasts until the page is closed
  }
}

/** Follows the system theme while the visitor hasn't picked one. */
export function followSystemTheme() {
  const media = matchMedia(LIGHT);
  const onChange = () => {
    const choice = saved();
    if (choice !== 'dark' && choice !== 'light') apply(media.matches ? 'light' : 'dark');
  };
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}
