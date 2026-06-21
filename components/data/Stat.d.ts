import * as React from 'react';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The big number, e.g. "3.2×" or "48k" */
  value: React.ReactNode;
  /** Uppercase mono caption */
  label: string;
  /** Optional change indicator, e.g. "12%" */
  delta?: string;
  /** @default "up" */
  trend?: 'up' | 'down';
  /** Value color (token/CSS). @default ink */
  accent?: string;
}

/** Headline metric — display number + mono label + optional trend delta. */
export function Stat(props: StatProps): JSX.Element;
