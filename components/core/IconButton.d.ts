import * as React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default "secondary" */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** @default "round" */
  shape?: 'round' | 'rounded';
  /** Accessible label (required — icon-only) */
  label: string;
  children?: React.ReactNode;
}

/** Soft icon-only button, round by default. Always pass `label`. */
export function IconButton(props: IconButtonProps): JSX.Element;
