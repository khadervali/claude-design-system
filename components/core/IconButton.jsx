import React, { useState } from 'react';

/**
 * Round/soft icon-only button. Subtle fill, gentle press. No hard shadow.
 */
export function IconButton({ variant = 'secondary', size = 'md', shape = 'round', label, disabled = false, onClick, children, style = {}, ...rest }) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const sizes = { sm: 32, md: 40, lg: 48 };
  const dim = sizes[size] || sizes.md;

  const palette = {
    primary:   { bg: 'var(--accent-500)', bgHover: 'var(--accent-450)', fg: '#fff' },
    secondary: { bg: 'var(--ink-100)', bgHover: 'var(--ink-200)', fg: 'var(--ink-900)' },
    ghost:     { bg: 'transparent', bgHover: 'var(--ink-100)', fg: 'var(--ink-700)' },
  };
  const p = palette[variant] || palette.secondary;

  return (
    <button
      type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)} onMouseUp={() => setActive(false)}
      style={{
        width: dim, height: dim, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: disabled ? 'var(--ink-400)' : p.fg,
        background: disabled ? 'var(--ink-50)' : (hover ? p.bgHover : p.bg),
        border: 'none',
        borderRadius: shape === 'round' ? '999px' : 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: !disabled && active ? 'scale(0.92)' : 'scale(1)',
        transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
