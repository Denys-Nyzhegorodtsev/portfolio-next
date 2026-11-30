// Libraries
import { useId } from 'react';

// Types
import type { IconProps } from '@/content/snippets';
import type { IconPreviewProps } from './IconPreview.types';

// Styles
import styles from './IconPreview.module.scss';

// the colours of the source SVG, used by variant="original"
const ORIGINAL = { from: '#FF5F6D', to: '#FFC371' };

function paintOf(p: IconProps) {
  if (p.variant === 'solid') return { type: 'solid', from: p.color ?? '#000', to: '', x2: 0, y2: 0 } as const;
  if (p.variant === 'original') return { type: 'linear', ...ORIGINAL, x2: 1, y2: 1 } as const;
  const from = p.colorFirst ?? ORIGINAL.from;
  const to = p.colorSecond ?? ORIGINAL.to;
  if (p.gradientType === 'radial') return { type: 'radial', from, to, x2: 0, y2: 0 } as const;
  const vertical = p.gradientDirection === 'vertical';
  return { type: 'linear', from, to, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 } as const;
}

/**
 * Renders the demo heart the way an SVGForce <Icon> would with these props,
 * so the preview changes as the code in ConverterDemo changes.
 */
export function IconPreview({ label, ...props }: IconPreviewProps) {
  const id = `heart-${useId()}`;
  const paint = paintOf(props);

  /** SMIL animation that swaps a stop between two colours */
  const cycle = (a: string, b: string) =>
    props.animate && (
      <animate
        attributeName="stop-color"
        values={`${a};${b};${a}`}
        dur={`${props.animationDuration ?? 3}s`}
        repeatCount="indefinite"
      />
    );

  const stops = (
    <>
      <stop offset="0" stopColor={paint.from}>{cycle(paint.from, paint.to)}</stop>
      <stop offset="1" stopColor={paint.to}>{cycle(paint.to, paint.from)}</stop>
    </>
  );

  return (
    <svg
      className={styles.icon}
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
      style={{ width: props.size, height: props.size, opacity: props.opacity ?? 1 }}
    >
      <defs>
        {paint.type === 'radial' && (
          <radialGradient id={id} cx="50%" cy="45%" r="60%">
            {stops}
          </radialGradient>
        )}
        {paint.type === 'linear' && (
          <linearGradient id={id} x1="0" y1="0" x2={paint.x2} y2={paint.y2}>
            {stops}
          </linearGradient>
        )}
      </defs>
      <path
        d="M50,88 C20,66 6,48 6,31 C6,18 16,8 29,8 C38,8 45,13 50,20 C55,13 62,8 71,8 C84,8 94,18 94,31 C94,48 80,66 50,88 Z"
        fill={paint.type === 'solid' ? paint.from : `url(#${id})`}
      />
    </svg>
  );
}
