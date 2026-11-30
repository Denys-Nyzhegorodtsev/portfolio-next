'use client';

// Libraries
import { useEffect, useState } from 'react';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/motion';

// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import { TickerRow } from '@/components/molecules/TickerRow/TickerRow';

// Styles
import styles from './LiveTicker.module.scss';

interface Row {
  pair: string;
  price: number;
  open: number;
  history: number[];
  flash: 'up' | 'down' | null;
  flashKey: number;
}

const SEED: [string, number][] = [
  ['BTC/USDT', 96420],
  ['ETH/USDT', 3412.5],
  ['SOL/USDT', 212.34],
  ['TON/USDT', 6.182],
  ['XRP/USDT', 1.4231],
];

const START: Row[] = SEED.map(([pair, v]) => ({
  pair,
  price: v,
  open: v,
  history: Array.from({ length: 24 }, (_, i) => v * (1 + Math.sin(i / 3 + v) * 0.004)),
  flash: null,
  flashKey: 0,
}));

/** The row after one price change of `factor`. */
function tick(row: Row, factor: number): Row {
  const price = row.price * factor;
  return {
    ...row,
    price,
    flash: price >= row.price ? 'up' : 'down',
    flashKey: row.flashKey + 1,
    history: [...row.history.slice(1), price],
  };
}

interface Props {
  connected: string;
  head: string[];
  note: string;
  className?: string;
}

/**
 * A fake price stream. In production this would be a WebSocket; here a timer
 * pushes a tick to one row every 1.6–3 s (never the same row twice in a row),
 * calm enough to read. Re-keying the row on each tick restarts its flash.
 */
export function LiveTicker({ connected, head, note, className }: Props) {
  const [rows, setRows] = useState(START);
  const [rate, setRate] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let last = -1;
    let count = 0;
    let timer: ReturnType<typeof setTimeout>;

    const loop = () => {
      if (!document.hidden) {
        let i = Math.floor(Math.random() * (START.length - 1));
        if (i >= last) i++; // skip the row that just changed
        last = i;
        const factor = 1 + (Math.random() - 0.49) * 0.003;
        setRows((list) => list.map((row, n) => (n === i ? tick(row, factor) : row)));
        count++;
      }
      timer = setTimeout(loop, 1600 + Math.random() * 1400);
    };
    timer = setTimeout(loop);

    // average over 5 s, since a tick or none per second reads as 0/1 noise
    const meter = setInterval(() => {
      setRate(Math.round((count / 5) * 10) / 10);
      count = 0;
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(meter);
    };
  }, []);

  return (
    <div className={cx(styles.ticker, className)} data-inspect="ticker">
      <div className={styles.head}>
        <span className={styles.ws}>
          <ColorDot color="var(--up)" pulse="var(--up)" />
          {connected}
        </span>
        <span>{rate} msg/s</span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TickerRow
              key={row.pair + row.flashKey}
              pair={row.pair}
              price={row.price}
              open={row.open}
              history={row.history}
              flash={row.flash}
            />
          ))}
        </tbody>
      </table>
      <div className={styles.note}>{note}</div>
    </div>
  );
}
