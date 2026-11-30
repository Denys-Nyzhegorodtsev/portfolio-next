// Types
import type { ReactNode } from 'react';

export interface FooterColumnProps {
  title: string;
  as?: 'div' | 'nav';
  children: ReactNode;
}
