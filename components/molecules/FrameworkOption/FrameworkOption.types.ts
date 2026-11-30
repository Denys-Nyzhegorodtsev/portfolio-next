export interface FrameworkOptionProps {
  label: string;
  /** Brand colour of the dot */
  color: string;
  /** This build */
  active?: boolean;
  /** Where the other build lives; without it the button says "soon" */
  href?: string;
  soonLabel: string;
  title?: string;
}
