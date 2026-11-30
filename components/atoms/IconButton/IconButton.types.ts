// Types
import type Link from 'next/link';
import type { ComponentProps } from 'react';

export interface IconButtonLinkProps extends Omit<ComponentProps<typeof Link>, 'href'> {
  to: string;
}

export interface IconButtonButtonProps extends ComponentProps<'button'> {
  to?: undefined;
}

export type IconButtonProps = IconButtonLinkProps | IconButtonButtonProps;
