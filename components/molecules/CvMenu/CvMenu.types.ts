export interface CvMenuFile {
  label: string;
  href: string;
  /** Name the browser saves the file under */
  download: string;
}

export interface CvMenuProps {
  label: string;
  files: readonly CvMenuFile[];
}
