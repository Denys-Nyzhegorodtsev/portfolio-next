// Config
import { otherLocale } from '@/config/i18n';

// Components
import { IconButton } from '@/components/atoms/IconButton/IconButton';

// Types
import type { Locale } from '@/config/i18n';

export function LangSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const other = otherLocale(locale);

  return (
    <IconButton to={other.path} hrefLang={other.language} title={other.name} aria-label={`${label}: ${other.name}`}>
      {other.code.toUpperCase()}
    </IconButton>
  );
}
