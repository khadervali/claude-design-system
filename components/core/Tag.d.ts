import * as React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Leading dot color */
  dotColor?: string;
  /** Show a remove (×) button and handle it */
  onRemove?: () => void;
  /** Selected/active state (ink fill) */
  active?: boolean;
  children?: React.ReactNode;
}

/** Soft pill chip for filters and categories; ink-filled when active. */
export function Tag(props: TagProps): JSX.Element;
