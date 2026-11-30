// Types
import type { ComponentProps } from 'react';

export type MiniButtonSize = 'sm' | 'md';

export interface MiniButtonLinkProps extends ComponentProps<'a'> {
  href: string;
  size?: MiniButtonSize;
}

export interface MiniButtonButtonProps extends ComponentProps<'button'> {
  href?: undefined;
  size?: MiniButtonSize;
}

export type MiniButtonProps = MiniButtonLinkProps | MiniButtonButtonProps;
