import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "neutral" */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  /** Filled instead of soft-tinted */
  solid?: boolean;
  /** Leading status dot */
  dot?: boolean;
  children?: React.ReactNode;
}

/** Compact pill status / category label, soft-tinted or solid. */
export function Badge(props: BadgeProps): JSX.Element;
