export interface PhotoPictureProps {
  alt: string;
  /** `sizes` of the image; without it the small square (124 px) is used */
  sizes?: string;
  lazy?: boolean;
  className?: string;
}
