export interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel: string;
  /** Where to go when the browser doesn't let the page copy */
  fallbackHref: string;
  className?: string;
}
