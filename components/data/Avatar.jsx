import React from 'react';

/**
 * User/brand avatar — image or initials. Circle by default (people).
 */
export function Avatar({ src, name = '', size = 40, shape = 'circle', tone = 'neutral', style = {}, ...rest }) {
  const tones = {
    neutral: { bg: 'var(--ink-100)', fg: 'var(--ink-700)' },
    ink:     { bg: 'var(--ink-900)', fg: '#fff' },
    accent:  { bg: 'var(--accent-500)', fg: '#fff' },
    soft:    { bg: 'var(--accent-100)', fg: 'var(--accent-600)' },
  };
  const t = tones[tone] || tones.neutral;
  const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const radius = shape === 'circle' ? '999px' : 'var(--radius-md)';

  return (
    <span style={{
      width: size, height: size, flex: 'none', borderRadius: radius,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', fontFamily: 'var(--font-sans)', fontWeight: 600,
      fontSize: size * 0.4, background: t.bg, color: t.fg, ...style,
    }} {...rest}>
      {src
        ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : (initials || '·')}
    </span>
  );
}
