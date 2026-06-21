import * as React from 'react';

export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  /** Optional trailing label */
  label?: string;
  id?: string;
  style?: React.CSSProperties;
}

/** Binary on/off toggle — lime track when on, ink knob. */
export function Switch(props: SwitchProps): JSX.Element;
