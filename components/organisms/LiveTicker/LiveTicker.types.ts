export interface LiveTickerRow {
  pair: string;
  price: number;
  open: number;
  history: number[];
  flash: 'up' | 'down' | null;
  flashKey: number;
}

export interface LiveTickerProps {
  connected: string;
  head: string[];
  note: string;
  className?: string;
}
