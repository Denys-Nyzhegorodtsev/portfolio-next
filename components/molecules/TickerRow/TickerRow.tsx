// Libraries
import { cx } from '@/lib/cx';

// Components
import { PriceChange } from '@/components/atoms/PriceChange/PriceChange';
import { SparkLine } from '@/components/atoms/SparkLine/SparkLine';

// Types
import type { TickerRowProps } from './TickerRow.types';

// Styles
import styles from './TickerRow.module.scss';

const format = (price: number) =>
  price >= 1000
    ? price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : price.toFixed(price < 10 ? 4 : 2);

export function TickerRow({ pair, price, open, history, flash }: TickerRowProps) {
  return (
    <tr className={cx(styles.row, flash === 'up' && styles.flashUp, flash === 'down' && styles.flashDown)}>
      <td>{pair}</td>
      <td>{format(price)}</td>
      <td>
        <PriceChange percent={(price / open - 1) * 100} />
      </td>
      <td>
        <SparkLine values={history} />
      </td>
    </tr>
  );
}
