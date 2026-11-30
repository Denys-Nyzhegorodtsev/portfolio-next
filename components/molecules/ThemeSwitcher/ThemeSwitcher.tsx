'use client';

import { useEffect } from 'react';
import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import { IconButton } from '@/components/atoms/IconButton/IconButton';
import { followSystemTheme, toggleTheme } from '@/lib/theme';
import s from './ThemeSwitcher.module.scss';

export function ThemeSwitcher({ label }: { label: string }) {
  useEffect(followSystemTheme, []);

  return (
    <IconButton aria-label={label} title={label} onClick={toggleTheme}>
      {/* the icon shows the theme you will switch to; CSS picks one, so SSR and client agree */}
      <AppIcon className={s.sun} name="sun" />
      <AppIcon className={s.moon} name="moon" />
    </IconButton>
  );
}
