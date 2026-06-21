import * as React from 'react';

export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text color. @default accent blue */
  color?: string;
  children?: React.ReactNode;
}

/** Small accent-colored semibold kicker that sits above a heading. */
export function Eyebrow(props: EyebrowProps): JSX.Element;
