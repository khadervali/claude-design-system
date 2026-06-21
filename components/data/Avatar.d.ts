import * as React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL; falls back to initials when absent */
  src?: string;
  /** Full name — used for initials and alt text */
  name?: string;
  /** Pixel size. @default 40 */
  size?: number;
  /** @default "circle" */
  shape?: 'circle' | 'rounded';
  /** Initials tile color. @default "neutral" */
  tone?: 'neutral' | 'ink' | 'accent' | 'soft';
}

/** User or brand avatar — image or initials. Circle by default. */
export function Avatar(props: AvatarProps): JSX.Element;
