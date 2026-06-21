import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Field label rendered above the input */
  label?: string;
  /** Helper text below the field */
  hint?: string;
  /** Error message — also turns the border red */
  error?: string;
  /** Leading icon node */
  iconLeft?: React.ReactNode;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
}

/** Labelled text input with hint, error and optional leading icon. */
export function Input(props: InputProps): JSX.Element;
