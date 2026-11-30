export interface WindowControlsProps {
  closeLabel: string;
  minLabel: string;
  maxLabel: string;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
}
