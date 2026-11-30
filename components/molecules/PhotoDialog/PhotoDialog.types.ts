// Types
import type { Ref } from 'react';

export interface PhotoDialogHandle {
  open: () => void;
}

export interface PhotoDialogProps {
  alt: string;
  close: string;
  ref?: Ref<PhotoDialogHandle>;
}
