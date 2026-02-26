'use client';

import { forwardRef } from 'react';
import styles from './Form.module.css';

const Input = forwardRef(function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  className = '',
  id,
  ...props
}, ref) {
  const inputClasses = [
    styles.input,
    error && styles.inputError,
    disabled && styles.inputDisabled,
    className
  ].filter(Boolean).join(' ');

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value, e);
    }
  };

  return (
    <input
      ref={ref}
      id={id}
      type={type}
      className={inputClasses}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      aria-invalid={error ? 'true' : 'false'}
      {...props}
    />
  );
});

export default Input;
