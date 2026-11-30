// Config
import { otherLocale } from '@/config/i18n';

// Components
import { IconButton } from '@/components/atoms/IconButton/IconButton';

// Types
import type { LangSwitcherProps } from './LangSwitcher.types';

export function LangSwitcher({ locale, label }: LangSwitcherProps) {
  const other = otherLocale(locale);

  return (
    <IconButton to={other.path} hrefLang={other.language} title={other.name} aria-label={`${label}: ${other.name}`}>
      {other.code.toUpperCase()}
    </IconButton>
  );
}
