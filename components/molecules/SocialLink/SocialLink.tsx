import { AppIcon } from '@/components/atoms/AppIcon/AppIcon';
import type { IconName } from '@/lib/icons';
import s from './SocialLink.module.scss';

interface Props {
  icon: IconName;
  label: string;
  href: string;
  title?: string;
  external?: boolean;
}

export function SocialLink({ icon, label, href, title, external }: Props) {
  return (
    <a
      className={s.social}
      href={href}
      title={title}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      <AppIcon className={s.icon} name={icon} />
      <span className={s.text}>{label}</span>
    </a>
  );
}
