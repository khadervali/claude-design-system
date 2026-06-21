import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** default = hairline + soft shadow · panel = grey fill · flat = hairline only · inverse = black. @default "default" */
  variant?: 'default' | 'panel' | 'flat' | 'inverse';
  /** Render as a different element (e.g. "a", "article") */
  as?: keyof JSX.IntrinsicElements;
  /** Lift + shadow on hover for clickable cards */
  interactive?: boolean;
  children?: React.ReactNode;
}

/**
 * Flat, refined surface container. Generous radius, soft depth.
 * @startingPoint section="Core" subtitle="Surface variants" viewport="460x220"
 */
export function Card(props: CardProps): JSX.Element;
