import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = blue pill · secondary = grey pill · outline · inverse (white on dark) · text (inline link). @default "primary" */
  variant?: 'primary' | 'secondary' | 'outline' | 'inverse' | 'text';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * Refined pill button. Solid accent-blue primary with subtle hover/press.
 * @startingPoint section="Core" subtitle="Pill button — 5 variants" viewport="440x120"
 */
export function Button(props: ButtonProps): JSX.Element;
