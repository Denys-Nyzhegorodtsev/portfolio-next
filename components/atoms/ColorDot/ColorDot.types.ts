export interface ColorDotProps {
  /** Any CSS colour: '#00dc82', 'var(--up)' */
  color: string;
  /** Diameter in px */
  size?: number;
  /** Colour of the pulsing ring; no ring without it */
  pulse?: string;
}
