export interface TickerRowProps {
  pair: string;
  price: number;
  /** Price the 24h change is counted from */
  open: number;
  history: number[];
  flash: 'up' | 'down' | null;
}
