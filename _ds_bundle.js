/* @ds-bundle: {"format":3,"namespace":"DigiPresenceDesignSystem_a1c841","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Stat","sourcePath":"components/data/Stat.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7e6f07abc670","components/core/Button.jsx":"bdd43cfe4a1d","components/core/Card.jsx":"f0e3a9662140","components/core/Eyebrow.jsx":"497133d713eb","components/core/IconButton.jsx":"bf28728c7ee8","components/core/Tag.jsx":"ab492918f922","components/data/Avatar.jsx":"2f01bf2279e3","components/data/Stat.jsx":"8a94a88678fd","components/forms/Input.jsx":"fafbfbe0d5ef","components/forms/Switch.jsx":"7845bcd3cd5f","ui_kits/app/screens.jsx":"07ac89ad5c21","ui_kits/app/shell.jsx":"93275e0ff141","ui_kits/website/Footer.jsx":"b52f8292a1fe","ui_kits/website/Header.jsx":"ef4c5d5cc05c","ui_kits/website/Hero.jsx":"244a9caa11c6","ui_kits/website/Pricing.jsx":"e4204ff35286","ui_kits/website/Services.jsx":"1910f119c8f4","ui_kits/website/Showcase.jsx":"d69c9d2a4a2e","ui_kits/website/icons.jsx":"814cccb1e24a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DigiPresenceDesignSystem_a1c841 = window.DigiPresenceDesignSystem_a1c841 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small status / category label, pill-shaped, soft-tinted or solid.
 */
function Badge({
  tone = 'neutral',
  solid = false,
  dot = false,
  children,
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      bg: 'var(--ink-100)',
      fg: 'var(--ink-700)',
      solidBg: 'var(--ink-900)',
      solidFg: '#fff'
    },
    accent: {
      bg: 'var(--accent-100)',
      fg: 'var(--accent-600)',
      solidBg: 'var(--accent-500)',
      solidFg: '#fff'
    },
    success: {
      bg: 'var(--success-bg)',
      fg: 'var(--success)',
      solidBg: 'var(--success)',
      solidFg: '#fff'
    },
    warning: {
      bg: 'var(--warning-bg)',
      fg: 'var(--warning)',
      solidBg: 'var(--warning)',
      solidFg: '#fff'
    },
    danger: {
      bg: 'var(--danger-bg)',
      fg: 'var(--danger)',
      solidBg: 'var(--danger)',
      solidFg: '#fff'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 600,
      lineHeight: 1,
      padding: '5px 11px',
      borderRadius: 'var(--radius-pill)',
      background: solid ? t.solidBg : t.bg,
      color: solid ? t.solidFg : t.fg,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * DigiPresence Button — refined pill control.
 * Primary = solid accent-blue pill. Subtle hover lighten, gentle press scale.
 */
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  children,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const sizes = {
    sm: {
      height: 36,
      padding: '0 16px',
      fontSize: 15,
      gap: 6,
      radius: 'var(--radius-pill)'
    },
    md: {
      height: 46,
      padding: '0 24px',
      fontSize: 17,
      gap: 8,
      radius: 'var(--radius-pill)'
    },
    lg: {
      height: 56,
      padding: '0 32px',
      fontSize: 19,
      gap: 9,
      radius: 'var(--radius-pill)'
    }
  };
  const s = sizes[size] || sizes.md;
  const palette = {
    primary: {
      bg: 'var(--accent-500)',
      bgHover: 'var(--accent-450)',
      fg: '#fff',
      border: 'transparent'
    },
    secondary: {
      bg: 'var(--ink-100)',
      bgHover: 'var(--ink-200)',
      fg: 'var(--ink-900)',
      border: 'transparent'
    },
    outline: {
      bg: 'transparent',
      bgHover: 'var(--ink-50)',
      fg: 'var(--ink-900)',
      border: 'var(--ink-200)'
    },
    inverse: {
      bg: 'var(--white)',
      bgHover: '#f0f0f2',
      fg: 'var(--ink-900)',
      border: 'transparent'
    },
    text: {
      bg: 'transparent',
      bgHover: 'transparent',
      fg: 'var(--accent-600)',
      border: 'transparent'
    }
  };
  const p = palette[variant] || palette.primary;
  const isText = variant === 'text';
  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: isText ? 'auto' : s.height,
    padding: isText ? 0 : s.padding,
    width: fullWidth ? '100%' : 'auto',
    fontFamily: 'var(--font-sans)',
    fontSize: s.fontSize,
    fontWeight: 500,
    lineHeight: 1,
    color: disabled ? 'var(--ink-400)' : p.fg,
    background: disabled ? 'var(--ink-100)' : hover ? p.bgHover : p.bg,
    border: p.border === 'transparent' ? 'none' : `1px solid ${p.border}`,
    borderRadius: isText ? 0 : s.radius,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transform: !disabled && active && !isText ? 'scale(0.97)' : 'scale(1)',
    textDecoration: isText && hover ? 'underline' : 'none',
    transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
    whiteSpace: 'nowrap',
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: btnStyle
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Surface container — flat & refined. default = hairline + soft shadow,
 * panel = grey fill (Apple section card), inverse = black.
 */
function Card({
  variant = 'default',
  as = 'div',
  interactive = false,
  children,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const variants = {
    default: {
      bg: 'var(--surface-card)',
      fg: 'var(--text-primary)',
      border: '1px solid var(--ink-100)',
      shadow: 'var(--shadow-sm)'
    },
    panel: {
      bg: 'var(--ink-50)',
      fg: 'var(--text-primary)',
      border: 'none',
      shadow: 'none'
    },
    flat: {
      bg: 'var(--surface-card)',
      fg: 'var(--text-primary)',
      border: '1px solid var(--ink-200)',
      shadow: 'none'
    },
    inverse: {
      bg: 'var(--black)',
      fg: 'var(--text-inverse)',
      border: 'none',
      shadow: 'none'
    }
  };
  const v = variants[variant] || variants.default;
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: v.bg,
      color: v.fg,
      border: v.border,
      borderRadius: 'var(--radius-xl)',
      boxShadow: interactive && hover ? 'var(--shadow-md)' : v.shadow,
      padding: 'var(--space-6)',
      transform: interactive && hover ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow / kicker that sits above a heading — small, accent-colored, semibold.
 * Apple-style: a quiet category cue, not a loud label.
 */
function Eyebrow({
  color = 'var(--accent-600)',
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 0,
      lineHeight: 1.2,
      color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Round/soft icon-only button. Subtle fill, gentle press. No hard shadow.
 */
function IconButton({
  variant = 'secondary',
  size = 'md',
  shape = 'round',
  label,
  disabled = false,
  onClick,
  children,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const dim = sizes[size] || sizes.md;
  const palette = {
    primary: {
      bg: 'var(--accent-500)',
      bgHover: 'var(--accent-450)',
      fg: '#fff'
    },
    secondary: {
      bg: 'var(--ink-100)',
      bgHover: 'var(--ink-200)',
      fg: 'var(--ink-900)'
    },
    ghost: {
      bg: 'transparent',
      bgHover: 'var(--ink-100)',
      fg: 'var(--ink-700)'
    }
  };
  const p = palette[variant] || palette.secondary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: disabled ? 'var(--ink-400)' : p.fg,
      background: disabled ? 'var(--ink-50)' : hover ? p.bgHover : p.bg,
      border: 'none',
      borderRadius: shape === 'round' ? '999px' : 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transform: !disabled && active ? 'scale(0.92)' : 'scale(1)',
      transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill chip for filters / categories. Soft grey by default, solid ink when active.
 */
function Tag({
  children,
  dotColor,
  onRemove,
  active = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 500,
      lineHeight: 1,
      padding: '7px 14px',
      borderRadius: 'var(--radius-pill)',
      border: 'none',
      background: active ? 'var(--ink-900)' : 'var(--ink-100)',
      color: active ? '#fff' : 'var(--ink-700)',
      cursor: 'pointer',
      transition: 'background var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, rest), dotColor && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 999,
      background: dotColor
    }
  }), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    "aria-label": "Remove",
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      padding: 0,
      color: 'inherit',
      fontSize: 16,
      lineHeight: 1,
      marginLeft: 1,
      opacity: 0.6
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * User/brand avatar — image or initials. Circle by default (people).
 */
function Avatar({
  src,
  name = '',
  size = 40,
  shape = 'circle',
  tone = 'neutral',
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      bg: 'var(--ink-100)',
      fg: 'var(--ink-700)'
    },
    ink: {
      bg: 'var(--ink-900)',
      fg: '#fff'
    },
    accent: {
      bg: 'var(--accent-500)',
      fg: '#fff'
    },
    soft: {
      bg: 'var(--accent-100)',
      fg: 'var(--accent-600)'
    }
  };
  const t = tones[tone] || tones.neutral;
  const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const radius = shape === 'circle' ? '999px' : 'var(--radius-md)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      width: size,
      height: size,
      flex: 'none',
      borderRadius: radius,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: size * 0.4,
      background: t.bg,
      color: t.fg,
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials || '·');
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Headline metric — big display number + quiet label + optional trend delta.
 */
function Stat({
  value,
  label,
  delta,
  trend = 'up',
  accent = 'var(--ink-900)',
  style = {},
  ...rest
}) {
  const trendColor = trend === 'down' ? 'var(--danger)' : 'var(--success)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 52,
      lineHeight: 1,
      letterSpacing: '-0.025em',
      color: accent
    }
  }, value), delta != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: trendColor
    }
  }, trend === 'down' ? '↓' : '↑', " ", delta)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: 400,
      color: 'var(--text-secondary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Text input — rounded, hairline border, soft blue focus ring.
 */
function Input({
  label,
  hint,
  error,
  iconLeft = null,
  id,
  type = 'text',
  disabled = false,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const inputId = id || `dp-input-${Math.random().toString(36).slice(2, 8)}`;
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--accent-500)' : 'var(--ink-200)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7,
      fontFamily: 'var(--font-sans)',
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--ink-700)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      height: 48,
      padding: '0 16px',
      background: disabled ? 'var(--ink-50)' : 'var(--paper-bright)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus && !error ? 'var(--shadow-focus)' : 'none',
      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)'
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: 'var(--ink-400)'
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--ink-900)',
      minWidth: 0,
      ...style
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * iOS-style toggle. Green track when on, white knob, soft motion.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style = {},
  ...rest
}) {
  const switchId = id || `dp-switch-${Math.random().toString(36).slice(2, 8)}`;
  const track = {
    width: 50,
    height: 30,
    borderRadius: 999,
    flex: 'none',
    border: 'none',
    background: checked ? 'var(--toggle-on)' : 'var(--ink-200)',
    position: 'relative',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background var(--dur) var(--ease-out)',
    opacity: disabled ? 0.6 : 1,
    padding: 0
  };
  const knob = {
    position: 'absolute',
    top: 2,
    left: checked ? 22 : 2,
    width: 26,
    height: 26,
    borderRadius: 999,
    background: '#fff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
    transition: 'left var(--dur) var(--ease-emph)'
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: switchId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      fontFamily: 'var(--font-sans)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    id: switchId,
    role: "switch",
    "aria-checked": checked,
    type: "button",
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: track
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: knob
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 400,
      color: 'var(--ink-800)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/screens.jsx
try { (() => {
/* DigiPresence app — Overview & Content screens */
function StatCard({
  value,
  label,
  delta,
  trend,
  accent
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Card,
    Stat
  } = DS;
  return /*#__PURE__*/React.createElement(Card, {
    variant: "default",
    style: {
      borderRadius: 'var(--radius-xl)'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: value,
    label: label,
    delta: delta,
    trend: trend,
    accent: accent
  }));
}
function PresenceScore() {
  const score = 82;
  const r = 64,
    c = 2 * Math.PI * r,
    off = c * (1 - score / 100);
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Card,
    Badge
  } = DS;
  return /*#__PURE__*/React.createElement(Card, {
    variant: "inverse",
    style: {
      borderRadius: 'var(--radius-2xl)',
      display: 'flex',
      gap: 28,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 160,
      height: 160,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "160",
    height: "160",
    viewBox: "0 0 160 160",
    style: {
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "80",
    cy: "80",
    r: r,
    fill: "none",
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: "12"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "80",
    cy: "80",
    r: r,
    fill: "none",
    stroke: "var(--accent-400)",
    strokeWidth: "12",
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: off
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 44,
      color: '#fff',
      lineHeight: 1
    }
  }, score), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: '#a1a1a6'
    }
  }, "/ 100"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Up 6 this month"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      color: '#fff',
      margin: '14px 0 8px',
      letterSpacing: '-0.02em'
    }
  }, "Your presence score"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: '#d2d2d7',
      margin: 0,
      maxWidth: 360,
      lineHeight: 1.5
    }
  }, "A blend of web traffic, social engagement and review velocity. You're outperforming 78% of local businesses.")));
}
function Activity() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Card
  } = DS;
  const rows = [{
    icon: window.IconImage,
    c: 'var(--accent-500)',
    t: 'New post published to Instagram',
    s: '2h ago · 1,204 reached'
  }, {
    icon: window.IconHeart,
    c: 'var(--danger)',
    t: 'Reel passed 5k views',
    s: '5h ago · "Spring drop"'
  }, {
    icon: window.IconMessage,
    c: 'var(--success)',
    t: '3 new DMs need a reply',
    s: 'Today · Community'
  }, {
    icon: window.IconGlobe,
    c: 'var(--ink-700)',
    t: 'Website traffic up 18%',
    s: 'This week · 2,890 visits'
  }];
  return /*#__PURE__*/React.createElement(Card, {
    variant: "default",
    style: {
      borderRadius: 'var(--radius-xl)',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 22px',
      borderBottom: '1px solid var(--ink-100)',
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 18
    }
  }, "Recent activity"), /*#__PURE__*/React.createElement("div", null, rows.map((row, i) => {
    const I = row.icon;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '14px 22px',
        borderBottom: i < rows.length - 1 ? '1px solid var(--ink-50)' : 'none'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 12,
        flex: 'none',
        background: 'var(--ink-50)',
        color: row.c,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(I, {
      size: 19
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 500,
        color: 'var(--ink-900)'
      }
    }, row.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--ink-500)'
      }
    }, row.s)));
  })));
}
function Overview() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--ink-500)'
    }
  }, "Good morning, Asha"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '-0.025em',
      margin: '4px 0 0'
    }
  }, "Here's how Bloom Boutique is showing up.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    value: "48.2k",
    label: "Total reach",
    delta: "12%",
    trend: "up"
  }), /*#__PURE__*/React.createElement(StatCard, {
    value: "3.9k",
    label: "New followers",
    delta: "8%",
    trend: "up",
    accent: "var(--accent-500)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    value: "2,890",
    label: "Website visits",
    delta: "18%",
    trend: "up"
  }), /*#__PURE__*/React.createElement(StatCard, {
    value: "4.9",
    label: "Avg. rating",
    delta: "0.2",
    trend: "up"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement(PresenceScore, null), /*#__PURE__*/React.createElement(Activity, null)));
}
function Content() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Card,
    Badge,
    Button,
    Tag
  } = DS;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const posts = {
    Mon: [{
      p: 'IG',
      c: 'var(--accent-500)',
      t: 'Spring lookbook'
    }],
    Tue: [{
      p: 'FB',
      c: 'var(--accent-700)',
      t: 'Customer story'
    }],
    Thu: [{
      p: 'IG',
      c: 'var(--accent-500)',
      t: 'Reel: behind the scenes'
    }, {
      p: 'Ads',
      c: 'var(--warning)',
      t: 'Boost top post'
    }],
    Fri: [{
      p: 'IG',
      c: 'var(--accent-500)',
      t: 'Weekend offer'
    }],
    Sat: [{
      p: 'WA',
      c: 'var(--success)',
      t: 'Broadcast: new arrivals'
    }]
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    active: true
  }, "This week"), /*#__PURE__*/React.createElement(Tag, null, "All platforms")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(window.IconSparkle, {
      size: 16
    })
  }, "Plan a post")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: 12
    }
  }, days.map(d => /*#__PURE__*/React.createElement(Card, {
    key: d,
    variant: "panel",
    style: {
      minHeight: 200,
      padding: 12,
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--ink-500)'
    }
  }, d), (posts[d] || []).map((post, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--paper-bright)',
      borderRadius: 12,
      padding: 10,
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      background: post.c,
      borderRadius: 6,
      padding: '2px 7px',
      marginBottom: 7
    }
  }, post.p), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--ink-800)',
      lineHeight: 1.35
    }
  }, post.t)))))));
}
Object.assign(window, {
  DPOverview: Overview,
  DPContent: Content
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/shell.jsx
try { (() => {
/* DigiPresence app — sidebar, topbar, login */
function Sidebar({
  active,
  onNav
}) {
  const {
    Avatar
  } = window.DigiPresenceDesignSystem_a1c841;
  const items = [{
    id: 'overview',
    label: 'Overview',
    icon: window.IconGrid
  }, {
    id: 'content',
    label: 'Content',
    icon: window.IconCalendar
  }, {
    id: 'analytics',
    label: 'Analytics',
    icon: window.IconChart
  }, {
    id: 'audience',
    label: 'Audience',
    icon: window.IconUsers
  }, {
    id: 'settings',
    label: 'Settings',
    icon: window.IconSettings
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 248,
      flex: 'none',
      background: 'var(--paper-bright)',
      borderRight: '1px solid var(--ink-100)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 10px 22px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup.svg",
    height: "22",
    alt: "DigiPresence"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, items.map(it => {
    const on = active === it.id;
    const I = it.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onNav(it.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 'var(--radius-md)',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        fontFamily: 'var(--font-sans)',
        fontSize: 15,
        fontWeight: on ? 600 : 400,
        background: on ? 'var(--accent-100)' : 'transparent',
        color: on ? 'var(--accent-600)' : 'var(--ink-700)',
        transition: 'background var(--dur-fast) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement(I, {
      size: 20
    }), it.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '12px 10px',
      borderTop: '1px solid var(--ink-100)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Asha Rao",
    tone: "soft",
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--ink-900)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Asha Rao"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-500)'
    }
  }, "Bloom Boutique"))));
}
function Topbar({
  title
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    IconButton,
    Avatar
  } = DS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 64,
      flex: 'none',
      borderBottom: '1px solid var(--ink-100)',
      background: 'rgba(251,251,253,0.8)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: '-0.02em',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Search",
    variant: "ghost"
  }, /*#__PURE__*/React.createElement(window.IconSearch, {
    size: 20
  })), /*#__PURE__*/React.createElement(IconButton, {
    label: "Notifications",
    variant: "ghost"
  }, /*#__PURE__*/React.createElement(window.IconBell, {
    size: 20
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: "Asha Rao",
    tone: "soft",
    size: 34
  })));
}
function Login({
  onLogin
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button,
    Input
  } = DS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--ink-50)',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'min(400px,100%)',
      background: 'var(--paper-bright)',
      borderRadius: 'var(--radius-2xl)',
      padding: 38,
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-stacked.svg",
    height: "84",
    alt: "DigiPresence"
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      letterSpacing: '-0.02em',
      textAlign: 'center',
      margin: '0 0 4px'
    }
  }, "Welcome back"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--ink-600)',
      textAlign: 'center',
      margin: '0 0 26px'
    }
  }, "Sign in to your presence dashboard."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    placeholder: "you@company.com",
    defaultValue: "asha@bloomboutique.in"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    defaultValue: "password"
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    size: "lg",
    onClick: onLogin
  }, "Sign in"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: 14,
      color: 'var(--accent-600)'
    }
  }, "Forgot password?")))));
}
Object.assign(window, {
  DPSidebar: Sidebar,
  DPTopbar: Topbar,
  DPLogin: Login
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
/* DigiPresence marketing — CTA band, footer, start-a-project modal */
function CTA({
  onStart
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button
  } = DS;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      padding: '96px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(36px,5.4vw,64px)',
      letterSpacing: '-0.03em',
      lineHeight: 1.05,
      margin: 0
    }
  }, "Ready to be", /*#__PURE__*/React.createElement("br", null), "impossible to ignore?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(18px,2.2vw,22px)',
      color: 'var(--ink-600)',
      maxWidth: 540,
      margin: '22px auto 0'
    }
  }, "Tell us about your brand. We'll send back a plan within two working days."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      marginTop: 32,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onStart
  }, "Start a project"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary"
  }, "Book a call"))));
}
function Footer() {
  const cols = [{
    h: 'Services',
    items: ['Web & Product', 'Social & Content', 'Talent & Consultancy', 'Paid Ads']
  }, {
    h: 'Company',
    items: ['Work', 'About', 'Careers', 'Contact']
  }, {
    h: 'Resources',
    items: ['Blog', 'Guides', 'Pricing', 'Support']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--ink-100)',
      background: 'var(--paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      padding: '52px 22px 40px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup.svg",
    height: "22",
    alt: "DigiPresence"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--ink-500)',
      marginTop: 16,
      maxWidth: 240,
      lineHeight: 1.5
    }
  }, "The digital presence partner for ambitious small businesses. Based in India, working everywhere.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--ink-900)',
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 11
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      color: 'var(--ink-500)',
      textDecoration: 'none'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--ink-900)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--ink-500)'
  }, i))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--ink-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      padding: '20px 22px',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 10,
      fontSize: 13,
      color: 'var(--ink-500)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 DigiPresence. All rights reserved."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--ink-500)'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--ink-500)'
    }
  }, "Terms"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--ink-500)'
    }
  }, "Cookies")))));
}
function StartModal({
  open,
  onClose
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button,
    Input
  } = DS;
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    if (open) setSent(false);
  }, [open]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      animation: 'dp-fade 0.25s ease'
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes dp-fade{from{opacity:0}to{opacity:1}} @keyframes dp-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 'min(460px, 100%)',
      background: 'var(--paper-bright)',
      borderRadius: 'var(--radius-2xl)',
      padding: 32,
      boxShadow: 'var(--shadow-lg)',
      animation: 'dp-rise 0.3s cubic-bezier(0.16,1,0.3,1)'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 999,
      background: 'var(--success-bg)',
      color: 'var(--success)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 18px'
    }
  }, /*#__PURE__*/React.createElement(window.IconCheck, {
    size: 28
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      margin: '0 0 8px'
    }
  }, "You're in the queue."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'var(--ink-600)',
      margin: '0 0 24px'
    }
  }, "We'll be in touch within two working days."), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    onClick: onClose
  }, "Done")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: '-0.02em',
      margin: '0 0 6px'
    }
  }, "Start a project"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--ink-600)',
      margin: '0 0 22px'
    }
  }, "A few details and we'll send back a plan."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Your name",
    placeholder: "Asha Rao"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    placeholder: "you@company.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "What do you need?",
    placeholder: "Website + social management"
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    size: "lg",
    onClick: () => setSent(true)
  }, "Send request")))));
}
Object.assign(window, {
  DPCTA: CTA,
  DPFooter: Footer,
  DPStartModal: StartModal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
/* DigiPresence marketing — sticky translucent header */
function Header({
  onNav,
  onStart
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button
  } = DS;
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = document.querySelector('[data-site-scroll]') || window;
    const onScroll = () => {
      const y = el === window ? window.scrollY : el.scrollTop;
      setScrolled(y > 8);
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  const links = ['Work', 'Services', 'Pricing', 'About'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: scrolled ? 'rgba(251,251,253,0.8)' : 'rgba(251,251,253,0.6)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: `1px solid ${scrolled ? 'var(--ink-100)' : 'transparent'}`,
      transition: 'border-color var(--dur) var(--ease-out), background var(--dur) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      height: 56,
      padding: '0 22px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav && onNav('home');
    },
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup.svg",
    height: "22",
    alt: "DigiPresence"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 34
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav && onNav(l.toLowerCase());
    },
    style: {
      fontSize: 14,
      fontWeight: 400,
      color: 'var(--ink-700)',
      textDecoration: 'none'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--ink-900)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--ink-700)'
  }, l))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: onStart
  }, "Get started")));
}
Object.assign(window, {
  DPHeader: Header
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
/* DigiPresence marketing — hero with animated presence-signal visual */
function PresenceVisual() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      maxWidth: 760,
      height: 360,
      margin: '0 auto'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes dp-pulse { 0%{transform:scale(.6);opacity:.55} 70%{opacity:0} 100%{transform:scale(1.9);opacity:0} }
        @media (prefers-reduced-motion: reduce){ .dp-ring{animation:none!important;opacity:.18!important} }
      `), [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "dp-ring",
    style: {
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: 320,
      height: 320,
      marginLeft: -160,
      marginTop: -160,
      border: '1.5px solid var(--accent-500)',
      borderRadius: '50%',
      animation: `dp-pulse 4.4s ${i * 1.1}s cubic-bezier(0.16,1,0.3,1) infinite`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%,-50%)',
      width: 132,
      height: 132,
      borderRadius: '50%',
      background: 'var(--ink-900)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 30px 80px rgba(0,113,227,0.25)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark-inverse.svg",
    width: "64",
    alt: ""
  })));
}
function Hero({
  onStart
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button
  } = DS;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      textAlign: 'center',
      padding: '92px 22px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 880,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 14px',
      borderRadius: 980,
      background: 'var(--accent-100)',
      color: 'var(--accent-600)',
      fontSize: 14,
      fontWeight: 600,
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement(window.IconSparkle, {
    size: 16
  }), " Digital presence, done right"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(44px, 7vw, 84px)',
      lineHeight: 1.04,
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)',
      margin: 0
    }
  }, "Your brand,", /*#__PURE__*/React.createElement("br", null), "impossible to ignore."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(19px, 2.4vw, 24px)',
      lineHeight: 1.45,
      color: 'var(--ink-600)',
      maxWidth: 620,
      margin: '24px auto 0',
      letterSpacing: '-0.01em'
    }
  }, "Websites, social, and the strategy to make both land. DigiPresence builds the digital presence that makes a small business feel ten times its size."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 34,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onStart
  }, "Start a project"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "text",
    iconRight: /*#__PURE__*/React.createElement(window.IconChevron, {
      size: 18
    })
  }, "See our work"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement(PresenceVisual, null)));
}
Object.assign(window, {
  DPHero: Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Pricing.jsx
try { (() => {
/* DigiPresence marketing — pricing with monthly/annual toggle */
function PricingCard({
  plan,
  price,
  period,
  blurb,
  features,
  featured,
  onStart
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Button,
    Badge
  } = DS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: featured ? 'var(--black)' : 'var(--paper-bright)',
      color: featured ? 'var(--text-inverse)' : 'var(--ink-900)',
      border: featured ? 'none' : '1px solid var(--ink-100)',
      borderRadius: 'var(--radius-2xl)',
      padding: 32,
      boxShadow: featured ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      transform: featured ? 'translateY(-8px)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 21,
      margin: 0
    }
  }, plan), featured && /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    solid: true
  }, "Most popular")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: featured ? '#a1a1a6' : 'var(--ink-600)',
      margin: '0 0 22px',
      lineHeight: 1.45
    }
  }, blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 48,
      letterSpacing: '-0.03em'
    }
  }, price), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: featured ? '#a1a1a6' : 'var(--ink-500)'
    }
  }, "/", period)), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '24px 0'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    variant: featured ? 'inverse' : 'primary',
    onClick: onStart
  }, "Choose ", plan)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, features.map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      fontSize: 15,
      color: featured ? '#d2d2d7' : 'var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement(window.IconCheck, {
    size: 18,
    style: {
      color: 'var(--accent-400)',
      flex: 'none',
      marginTop: 1
    }
  }), f))));
}
function Pricing({
  onStart
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Switch
  } = DS;
  const [annual, setAnnual] = React.useState(true);
  const mult = annual ? 0.8 : 1;
  const fmt = n => '₹' + Math.round(n * mult).toLocaleString('en-IN') + 'k';
  return /*#__PURE__*/React.createElement("section", {
    id: "pricing",
    style: {
      background: 'var(--ink-50)',
      padding: '88px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--accent-600)',
      marginBottom: 12
    }
  }, "Pricing"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(32px,4.4vw,48px)',
      letterSpacing: '-0.025em',
      margin: 0
    }
  }, "Plans that scale with you.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      margin: '26px 0 44px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: annual ? 'var(--ink-500)' : 'var(--ink-900)',
      fontWeight: 500
    }
  }, "Monthly"), /*#__PURE__*/React.createElement(Switch, {
    checked: annual,
    onChange: setAnnual
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: annual ? 'var(--ink-900)' : 'var(--ink-500)',
      fontWeight: 500
    }
  }, "Annual ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-600)'
    }
  }, "\xB7 save 20%"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(PricingCard, {
    plan: "Starter",
    price: fmt(15),
    period: "mo",
    blurb: "A presence to be proud of, fast.",
    features: ['1-page website', 'Social profile setup', 'Monthly report'],
    onStart: onStart
  }), /*#__PURE__*/React.createElement(PricingCard, {
    plan: "Growth",
    price: fmt(35),
    period: "mo",
    featured: true,
    blurb: "Always-on web + social, fully managed.",
    features: ['Up to 8-page website', '12 social posts / mo', 'Community management', 'Quarterly strategy call'],
    onStart: onStart
  }), /*#__PURE__*/React.createElement(PricingCard, {
    plan: "Scale",
    price: fmt(70),
    period: "mo",
    blurb: "A full digital team on tap.",
    features: ['Unlimited pages & apps', 'Daily social + ads', 'Dedicated manager', 'Hiring & consultancy'],
    onStart: onStart
  }))));
}
Object.assign(window, {
  DPPricing: Pricing
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
/* DigiPresence marketing — services + proof band */
function ServiceCard({
  icon,
  title,
  body,
  points
}) {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Card,
    Button
  } = DS;
  return /*#__PURE__*/React.createElement(Card, {
    variant: "panel",
    interactive: true,
    style: {
      display: 'flex',
      flexDirection: 'column',
      padding: 30,
      borderRadius: 'var(--radius-2xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 16,
      background: 'var(--paper-bright)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--accent-600)',
      boxShadow: 'var(--shadow-sm)'
    }
  }, icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      letterSpacing: '-0.02em',
      margin: '22px 0 10px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--ink-600)',
      margin: 0
    }
  }, body), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '18px 0 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, points.map(p => /*#__PURE__*/React.createElement("li", {
    key: p,
    style: {
      display: 'flex',
      gap: 9,
      alignItems: 'center',
      fontSize: 15,
      color: 'var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement(window.IconCheck, {
    size: 18,
    style: {
      color: 'var(--accent-500)',
      flex: 'none'
    }
  }), p))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "text",
    iconRight: /*#__PURE__*/React.createElement(window.IconChevron, {
      size: 16
    })
  }, "Learn more")));
}
function Services() {
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      padding: '80px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 680,
      margin: '0 auto 50px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--accent-600)',
      marginBottom: 12
    }
  }, "What we do"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(34px,4.6vw,52px)',
      letterSpacing: '-0.025em',
      lineHeight: 1.06,
      margin: 0
    }
  }, "Three ways to show up bigger.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(ServiceCard, {
    icon: /*#__PURE__*/React.createElement(window.IconGlobe, {
      size: 26
    }),
    title: "Web & Product",
    body: "Fast, beautiful websites and web apps that turn visitors into customers.",
    points: ['Design + build', 'SEO foundations', 'Analytics setup']
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: /*#__PURE__*/React.createElement(window.IconShare, {
      size: 26
    }),
    title: "Social & Content",
    body: "Always-on social management with content that actually sounds like you.",
    points: ['Content calendars', 'Design + copy', 'Community + DMs']
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: /*#__PURE__*/React.createElement(window.IconUsers, {
      size: 26
    }),
    title: "Talent & Consultancy",
    body: "The right people and the strategy to put your presence to work.",
    points: ['Hiring support', 'Growth advisory', 'Brand strategy']
  })));
}
function Proof() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Stat
  } = DS;
  const stats = [{
    value: '3.2×',
    label: 'Average reach lift in 90 days'
  }, {
    value: '180+',
    label: 'Brands launched & managed'
  }, {
    value: '14d',
    label: 'From kickoff to live site'
  }, {
    value: '4.9',
    label: 'Average client rating'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--black)',
      color: 'var(--text-inverse)',
      padding: '88px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(30px,4vw,44px)',
      letterSpacing: '-0.025em',
      color: '#fff',
      margin: '0 0 56px'
    }
  }, "Numbers that earn their keep."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24
    }
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(40px,5vw,60px)',
      letterSpacing: '-0.03em',
      color: 'var(--accent-400)',
      lineHeight: 1
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: '#a1a1a6',
      marginTop: 12,
      lineHeight: 1.4
    }
  }, s.label))))));
}
Object.assign(window, {
  DPServices: Services,
  DPProof: Proof
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Showcase.jsx
try { (() => {
/* DigiPresence marketing — selected work showcase with filter */
function BrowserMock({
  accent,
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      overflow: 'hidden',
      border: '1px solid var(--ink-100)',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 34,
      background: 'var(--ink-50)',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '0 12px',
      borderBottom: '1px solid var(--ink-100)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 999,
      background: '#ff5f57'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 999,
      background: '#febc2e'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 999,
      background: '#28c840'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 10,
      fontSize: 11,
      color: 'var(--ink-400)',
      fontFamily: 'var(--font-mono)'
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 150,
      background: accent,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 18,
      top: 20,
      width: '46%',
      height: 12,
      borderRadius: 6,
      background: 'rgba(255,255,255,0.9)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 18,
      top: 40,
      width: '64%',
      height: 8,
      borderRadius: 5,
      background: 'rgba(255,255,255,0.55)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 18,
      bottom: 18,
      width: 84,
      height: 26,
      borderRadius: 980,
      background: '#fff'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 18,
      top: 22,
      width: 96,
      height: 96,
      borderRadius: 16,
      background: 'rgba(255,255,255,0.25)'
    }
  })));
}
function Showcase() {
  const DS = window.DigiPresenceDesignSystem_a1c841;
  const {
    Tag,
    Badge
  } = DS;
  const all = [{
    name: 'Suresh Allergy & Chest Hospital',
    cat: 'Web',
    accent: '#0071e3',
    url: 'sureshchest.in'
  }, {
    name: 'Uma Maheswari Care',
    cat: 'Web',
    accent: '#00a85a',
    url: 'umacare.in'
  }, {
    name: 'CoolComfort HVAC',
    cat: 'Social',
    accent: '#6e6e73',
    url: '@coolcomfort'
  }, {
    name: 'VyapariTrack SaaS',
    cat: 'Web',
    accent: '#1d1d1f',
    url: 'vyaparitrack.com'
  }, {
    name: 'NearbyDine',
    cat: 'Social',
    accent: '#f08c00',
    url: '@nearbydine'
  }, {
    name: 'Star Clinic',
    cat: 'Ads',
    accent: '#0058b0',
    url: 'starclinic.in'
  }];
  const [filter, setFilter] = React.useState('All');
  const cats = ['All', 'Web', 'Social', 'Ads'];
  const shown = filter === 'All' ? all : all.filter(p => p.cat === filter);
  return /*#__PURE__*/React.createElement("section", {
    id: "work",
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      padding: '88px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 18,
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--accent-600)',
      marginBottom: 10
    }
  }, "Selected work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(32px,4.4vw,48px)',
      letterSpacing: '-0.025em',
      margin: 0
    }
  }, "Brands we've made unmissable.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, cats.map(c => /*#__PURE__*/React.createElement(Tag, {
    key: c,
    active: filter === c,
    onClick: () => setFilter(c)
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 22
    }
  }, shown.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(BrowserMock, {
    accent: p.accent,
    label: p.url
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 17,
      letterSpacing: '-0.01em',
      margin: 0
    }
  }, p.name), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, p.cat))))));
}
Object.assign(window, {
  DPShowcase: Showcase
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Showcase.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* DigiPresence icon set — Lucide-style strokes (1.75, 24px, round).
   Standardize on Lucide in production; these inline mirrors keep the kit self-contained. */
function Icon({
  d,
  size = 22,
  stroke = 1.75,
  fill = 'none',
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: fill,
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    "aria-hidden": "true"
  }, d ? /*#__PURE__*/React.createElement("path", {
    d: d
  }) : children);
}
const IconGlobe = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"
}));
const IconShare = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "18",
  cy: "5",
  r: "2.5"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "6",
  cy: "12",
  r: "2.5"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "18",
  cy: "19",
  r: "2.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"
}));
const IconUsers = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "9",
  cy: "8",
  r: "3.2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3.5 19c0-3 2.6-5 5.5-5s5.5 2 5.5 5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14c2 .5 3.5 2.4 3.5 5"
}));
const IconArrowRight = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14M13 6l6 6-6 6"
}));
const IconChevron = p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
  size: p.size || 16
}), /*#__PURE__*/React.createElement("path", {
  d: "M9 6l6 6-6 6"
}));
const IconCheck = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M5 12.5l4.5 4.5L19 7"
}));
const IconSparkle = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"
}));
const IconPlay = p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
  fill: "currentColor",
  stroke: "none"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8 5.5v13l11-6.5z"
}));
const IconMenu = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M4 7h16M4 12h16M4 17h16"
}));
const IconSearch = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "11",
  cy: "11",
  r: "7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M20 20l-3.5-3.5"
}));
const IconBell = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0"
}));
const IconGrid = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "4",
  width: "6.5",
  height: "6.5",
  rx: "1.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "13.5",
  y: "4",
  width: "6.5",
  height: "6.5",
  rx: "1.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "13.5",
  width: "6.5",
  height: "6.5",
  rx: "1.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "13.5",
  y: "13.5",
  width: "6.5",
  height: "6.5",
  rx: "1.5"
}));
const IconCalendar = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "5",
  width: "16",
  height: "16",
  rx: "2.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M4 9h16M8 3v4M16 3v4"
}));
const IconChart = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"
}));
const IconHeart = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 20s-7-4.5-9-9c-1.2-2.8.5-6 3.5-6 2 0 3.5 1.5 5.5 4 2-2.5 3.5-4 5.5-4 3 0 4.7 3.2 3.5 6-2 4.5-9 9-9 9z"
}));
const IconMessage = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 4V6a1 1 0 0 1 1-1z"
}));
const IconImage = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "4",
  width: "16",
  height: "16",
  rx: "2.5"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "9",
  cy: "9.5",
  r: "1.6"
}), /*#__PURE__*/React.createElement("path", {
  d: "M5 17l4.5-4.5 4 3.5 3-2.5L20 17"
}));
const IconSettings = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 3v2.5M12 18.5V21M21 12h-2.5M5.5 12H3M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8M18.4 18.4l-1.8-1.8M7.4 7.4L5.6 5.6"
}));
Object.assign(window, {
  IconGlobe,
  IconShare,
  IconUsers,
  IconArrowRight,
  IconChevron,
  IconCheck,
  IconSparkle,
  IconPlay,
  IconMenu,
  IconSearch,
  IconBell,
  IconGrid,
  IconCalendar,
  IconChart,
  IconHeart,
  IconMessage,
  IconImage,
  IconSettings
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/icons.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

})();
