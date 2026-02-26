'use client';

import styles from './Icon.module.css';

export default function Icon({
  name,
  size = 24,
  color,
  className = '',
  'aria-label': ariaLabel,
  ...props
}) {
  const iconClasses = [
    styles.icon,
    styles[`size${size}`],
    className
  ].filter(Boolean).join(' ');

  const iconStyle = color ? { color } : {};

  // This component expects children (the actual icon from lucide-react)
  // or you can pass the icon component directly
  return (
    <span
      className={iconClasses}
      style={iconStyle}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      {...props}
    >
      {props.children}
    </span>
  );
}
