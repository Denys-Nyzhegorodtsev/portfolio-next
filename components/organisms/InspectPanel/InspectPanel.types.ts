// Types
import type { Content } from '@/content/types';

/** Window size: normal, minimised to the title bar, or zoomed to fill the screen */
export type InspectPanelSize = 'normal' | 'min' | 'max';

export interface InspectPanelProps {
  ui: Content['ui'];
}
