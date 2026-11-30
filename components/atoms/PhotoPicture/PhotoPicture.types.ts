export interface PhotoPictureProps {
  alt: string;
  /** `sizes` of the image; without it only the small file is used */
  sizes?: string;
  lazy?: boolean;
  className?: string;
}
