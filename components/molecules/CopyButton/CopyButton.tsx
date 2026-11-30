'use client';

// Libraries
import { useState } from 'react';

// Components
import { MiniButton } from '@/components/atoms/MiniButton/MiniButton';

interface Props {
  text: string;
  label: string;
  copiedLabel: string;
  /** Where to go when the browser doesn't let the page copy */
  fallbackHref: string;
  className?: string;
}

/** Copies `text` and says so for a moment. */
export function CopyButton({ text, label, copiedLabel, fallbackHref, className }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      location.assign(fallbackHref);
    }
  };

  return (
    <MiniButton className={className} onClick={copy}>
      {copied ? copiedLabel : label}
    </MiniButton>
  );
}
