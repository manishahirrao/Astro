# Animations and Transitions Guide

This guide documents the comprehensive animation system implemented for the AstroSage UI redesign.

## Overview

The animation system provides:
- **Hover transitions** (200-300ms) for interactive elements
- **Scroll-triggered animations** using Intersection Observer API
- **Modal and dropdown animations** with scale/fade and slide-down effects
- **Form validation animations** with shake effects
- **Loading state animations** with spinners and skeleton screens
- **Reduced motion support** respecting user preferences
- **Performance-safe animations** using only transform and opacity

## Requirements Fulfilled

- ✅ 19.1: Hover transition effects (200-300ms, ease-in-out)
- ✅ 19.2: Scroll-triggered animations (fade-in with Intersection Observer)
- ✅ 19.3: Ease-in-out timing function
- ✅ 19.4: Modal animations (scale and fade)
- ✅ 19.5: Dropdown animations (slide-down, 250ms)
- ✅ 19.6: Form validation animations (shake effect)
- ✅ 19.7: Loading state animations (spinners, skeleton screens)
- ✅ 19.8: Reduced motion support (prefers-reduced-motion)
- ✅ 19.9: Animation duration limits (max 600ms)
- ✅ 19.10: Performance-safe properties (transform and opacity only)
- ✅ 19.11: No layout property animations

## File Structure

```
astro-app/src/
├── styles/shared/
│   └── animations.css          # Core animation utilities and keyframes
├── hooks/
│   └── useScrollAnimation.js   # Intersection Observer hook
├── components/ui/
│   ├── ScrollAnimateSection/   # Scroll-triggered animation wrapper
│   ├── Modal/                   # Modal with scale/fade animation
│   ├── Dropdown/                # Dropdown with slide-down animation
│   └── Skeleton/                # Loading skeleton components
```

## Usage Examples

### 1. Hover Transitions

All interactive elements already have hover transitions implemented:

```css
/* Buttons, links, cards automatically have transitions */
.button {
  transition: all var(--duration-normal) var(--timing-ease);
}

.button:hover {
  transform: scale(1.02);
}
```

### 2. Scroll-Triggered Animations

Use the `ScrollAnimateSection` component to add fade-in effects:

```jsx
import ScrollAnimateSection from '@/components/ui/ScrollAnimateSection';

function MyComponent() {
  return (
    <ScrollAnimateSection animation="fade-in-up">
      <h2>This content fades in when scrolled into view</h2>
      <p>Content here...</p>
    </ScrollAnimateSection>
  );
}
```

Available animation variants:
- `fade-in` - Simple fade
- `fade-in-up` - Fade with upward motion (default)
- `fade-in-down` - Fade with downward motion
- `fade-in-left` - Fade from left
- `fade-in-right` - Fade from right
- `scale-in` - Fade with scale effect

### 3. Custom Scroll Animation Hook

For more control, use the `useScrollAnimation` hook directly:

```jsx
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

function MyComponent() {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.1,      // Trigger when 10% visible
    triggerOnce: true,   // Animate only once
  });

  return (
    <div 
      ref={ref}
      className={isVisible ? 'animate-fade-in' : ''}
    >
      Content here
    </div>
  );
}
```

### 4. Modal Component

Use the Modal component for dialogs with scale/fade animation:

```jsx
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal Title"
        size="md"
      >
        <p>Modal content here</p>
      </Modal>
    </>
  );
}
```

Modal features:
- Scale and fade animation (300ms)
- Backdrop click to close
- Escape key to close
- Accessible (ARIA attributes)
- Prevents body scroll when open
- Sizes: sm, md, lg, xl

### 5. Dropdown Component

Use the Dropdown component for menus with slide-down animation:

```jsx
import Dropdown, { DropdownItem, DropdownDivider } from '@/components/ui/Dropdown';

function MyComponent() {
  return (
    <Dropdown trigger="Menu" align="left">
      <DropdownItem onClick={() => console.log('Item 1')}>
        Item 1
      </DropdownItem>
      <DropdownItem onClick={() => console.log('Item 2')}>
        Item 2
      </DropdownItem>
      <DropdownDivider />
      <DropdownItem onClick={() => console.log('Item 3')}>
        Item 3
      </DropdownItem>
    </Dropdown>
  );
}
```

Dropdown features:
- Slide-down animation (250ms)
- Click outside to close
- Escape key to close
- Accessible (ARIA attributes)
- Alignment options: left, right, center

### 6. Form Validation Animation

The shake animation is automatically applied to form inputs with errors:

```jsx
import { Input, FormField } from '@/components/ui/Form';

function MyForm() {
  const [error, setError] = useState('');

  return (
    <FormField label="Email" error={error}>
      <Input
        type="email"
        value={email}
        onChange={setEmail}
        error={!!error}
      />
    </FormField>
  );
}
```

The input will shake when an error is set, providing visual feedback.

### 7. Loading States

#### Spinner

```jsx
<div className="spinner" />
<div className="spinner spinner-lg" />
```

#### Skeleton Screens

```jsx
import { 
  Skeleton, 
  SkeletonText, 
  SkeletonAvatar, 
  SkeletonCard,
  SkeletonButton 
} from '@/components/ui/Skeleton';

function LoadingState() {
  return (
    <div>
      <SkeletonAvatar size={64} />
      <SkeletonText lines={3} />
      <SkeletonButton width={120} />
      <SkeletonCard />
    </div>
  );
}
```

### 8. Animation Utility Classes

Use these classes from `animations.css`:

```jsx
// Fade animations
<div className="animate-fade-in">...</div>
<div className="animate-fade-in-up">...</div>
<div className="animate-fade-in-down">...</div>

// Slide animations
<div className="animate-slide-in-left">...</div>
<div className="animate-slide-in-right">...</div>
<div className="animate-slide-down">...</div>

// Scale animations
<div className="animate-scale-in">...</div>
<div className="animate-scale-up">...</div>

// Error animation
<div className="animate-shake">...</div>

// Loading animations
<div className="animate-spin">...</div>
<div className="animate-pulse">...</div>

// Transition utilities
<div className="transition-colors">...</div>
<div className="transition-transform">...</div>
<div className="transition-all">...</div>

// Hover effects
<div className="hover-lift">...</div>
<div className="hover-scale">...</div>
<div className="hover-color-primary">...</div>
```

## Animation Tokens

All animations use design system tokens for consistency:

```css
/* Duration tokens (max 600ms) */
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
--duration-slower: 400ms;
--duration-slowest: 600ms;

/* Timing functions */
--timing-ease: cubic-bezier(0.4, 0, 0.2, 1);
--timing-ease-in: cubic-bezier(0.4, 0, 1, 1);
--timing-ease-out: cubic-bezier(0, 0, 0.2, 1);
```

## Performance Best Practices

### ✅ DO:
- Animate `transform` and `opacity` only
- Use `will-change` sparingly and remove after animation
- Limit simultaneous animations to 10 elements
- Use Intersection Observer for scroll animations
- Respect `prefers-reduced-motion`

### ❌ DON'T:
- Animate layout properties (width, height, top, left, margin, padding)
- Use JavaScript for animations that CSS can handle
- Exceed 600ms animation duration
- Animate more than 10 elements at once
- Ignore accessibility preferences

## Reduced Motion Support

The system automatically respects user motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  /* All animations are disabled or reduced */
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Users who prefer reduced motion will see:
- Instant state changes instead of animations
- No transform effects
- Immediate content visibility
- Essential loading indicators only (static)

## Testing Animations

### Manual Testing

1. **Hover Effects**: Hover over buttons, links, cards
2. **Scroll Animations**: Scroll down pages to see fade-in effects
3. **Modals**: Open/close modals to see scale/fade
4. **Dropdowns**: Open/close dropdowns to see slide-down
5. **Form Errors**: Submit invalid forms to see shake effect
6. **Loading States**: Check spinners and skeleton screens

### Reduced Motion Testing

Enable reduced motion in your OS:
- **macOS**: System Preferences → Accessibility → Display → Reduce motion
- **Windows**: Settings → Ease of Access → Display → Show animations
- **Browser DevTools**: Chrome/Edge → Rendering → Emulate CSS media feature prefers-reduced-motion

### Performance Testing

1. Open Chrome DevTools → Performance
2. Record while triggering animations
3. Check for:
   - 60fps frame rate
   - No layout thrashing
   - Smooth animation curves
   - No jank or stuttering

## Browser Support

All animations work in:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

Graceful degradation for older browsers:
- Animations fallback to instant state changes
- Core functionality remains intact
- No JavaScript errors

## Accessibility

All animations are accessible:
- ✅ Respects `prefers-reduced-motion`
- ✅ Keyboard navigation supported
- ✅ Focus indicators visible
- ✅ ARIA attributes for dynamic content
- ✅ Screen reader announcements
- ✅ No motion-triggered seizures (duration limits)

## Summary

The animation system provides a comprehensive, performant, and accessible solution for all animation needs in the AstroSage UI redesign. All animations:
- Use performance-safe properties (transform, opacity)
- Stay within 600ms duration limit
- Respect user motion preferences
- Follow design system tokens
- Are fully accessible
- Work across all modern browsers
