'use client';

// Libraries
import { useEffect } from 'react';
import { followSystemTheme, toggleTheme } from '@/lib/theme';

// Components
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { IconButton } from '@/components/atoms/IconButton/IconButton';

// Types
import type { ThemeSwitcherProps } from './ThemeSwitcher.types';

// Styles
import styles from './ThemeSwitcher.module.scss';

export function ThemeSwitcher({ label }: ThemeSwitcherProps) {
  useEffect(followSystemTheme, []);

  return (
    <IconButton aria-label={label} title={label} onClick={toggleTheme}>
      {/* the icon shows the theme you will switch to; CSS picks one, so SSR and client agree */}
      <AppIcon className={styles.sun} name="sun" />
      <AppIcon className={styles.moon} name="moon" />
    </IconButton>
  );
}
