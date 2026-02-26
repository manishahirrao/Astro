'use client';

import { forwardRef } from 'react';
import styles from './Form.module.css';

const TimePicker = forwardRef(function TimePicker({
  value,
  onChange,
  disabled = false,
  error = false,
  min,
  max,
  step,
  className = '',
  id,
  ...props
}, ref) {
  const inputClasses = [
    styles.input,
    styles.timePicker,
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
      type="time"
      className={inputClasses}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      min={min}
      max={max}
      step={step}
      aria-invalid={error ? 'true' : 'false'}
      {...props}
    />
  );
});

export default TimePicker;
