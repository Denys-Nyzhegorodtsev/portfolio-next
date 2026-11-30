// Types
import type { Ref } from 'react';

export interface CodeViewProps {
  /** Output of highlight(), which escapes the source */
  html: string;
  lines: number;
  className?: string;
  /** The scrolling element */
  ref?: Ref<HTMLDivElement>;
}
