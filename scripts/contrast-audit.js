/**
 * Color Contrast Audit Script
 * Tests all color combinations for WCAG AA compliance
 * - Normal text: 4.5:1 minimum
 * - Large text (18px+): 3:1 minimum
 */

// Color values from design system
const colors = {
  // Primary Colors
  primary: '#C8461A',
  primaryHover: '#B33A10',
  primaryLight: '#FFF4E6',
  primaryText: '#FF6B35', // Original orange for large text/decorative use
  
  // Secondary Colors
  secondary: '#1A1F71',
  secondaryHover: '#151960',
  secondaryLight: '#E8EAF6',
  
  // Accent Colors
  accent: '#996E00',
  accentHover: '#8F6900',
  cream: '#FFF9F0',
  
  // Neutral Palette
  white: '#FFFFFF',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#6B7280',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Functional Colors
  success: '#0A7A52',
  error: '#DC2626',
  warning: '#A36802',
  info: '#2563EB',
  
  // Footer-specific
  footerLinkHover: '#FFB87A',
};

/**
 * Convert hex color to RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

/**
 * Calculate relative luminance
 * https://www.w3.org/TR/WCAG20-TECHS/G17.html
 */
function getLuminance(rgb) {
  const { r, g, b } = rgb;
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 * https://www.w3.org/TR/WCAG20-TECHS/G17.html
 */
function getContrastRatio(color1, color2) {
  const lum1 = getLuminance(hexToRgb(color1));
  const lum2 = getLuminance(hexToRgb(color2));
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast ratio meets WCAG AA standards
 */
function meetsWCAG(ratio, isLargeText = false) {
  const minRatio = isLargeText ? 3 : 4.5;
  return {
    passes: ratio >= minRatio,
    ratio: ratio.toFixed(2),
    minRequired: minRatio,
    level: ratio >= 7 ? 'AAA' : ratio >= minRatio ? 'AA' : 'Fail'
  };
}

// Define actual color combinations used in the application
const colorCombinations = [
  // Primary button: white text on orange
  { name: 'Primary Button', text: 'white', bg: 'primary', largeText: false },
  { name: 'Primary Button Hover', text: 'white', bg: 'primaryHover', largeText: false },
  
  // Secondary button: white text on navy
  { name: 'Secondary Button', text: 'white', bg: 'secondary', largeText: false },
  { name: 'Secondary Button Hover', text: 'white', bg: 'secondaryHover', largeText: false },
  
  // Outline button: orange text on white/light backgrounds
  { name: 'Outline Button', text: 'primary', bg: 'white', largeText: false },
  { name: 'Outline Button Hover', text: 'primaryHover', bg: 'primaryLight', largeText: false },
  
  // Ghost button: navy text on white/gray
  { name: 'Ghost Button', text: 'secondary', bg: 'white', largeText: false },
  { name: 'Ghost Button Hover', text: 'secondary', bg: 'gray100', largeText: false },
  
  // Body text: gray900 on white
  { name: 'Body Text', text: 'gray900', bg: 'white', largeText: false },
  { name: 'Body Text on Cream', text: 'gray900', bg: 'cream', largeText: false },
  { name: 'Body Text on Primary Light', text: 'gray900', bg: 'primaryLight', largeText: false },
  { name: 'Body Text on Secondary Light', text: 'gray900', bg: 'secondaryLight', largeText: false },
  
  // Secondary text: gray600 on white
  { name: 'Secondary Text', text: 'gray600', bg: 'white', largeText: false },
  { name: 'Secondary Text on Cream', text: 'gray600', bg: 'cream', largeText: false },
  { name: 'Secondary Text on Gray50', text: 'gray600', bg: 'gray50', largeText: false },
  
  // Headings: gray900 on white (large text)
  { name: 'Heading H1', text: 'gray900', bg: 'white', largeText: true },
  { name: 'Heading H2', text: 'gray900', bg: 'white', largeText: true },
  { name: 'Heading H3', text: 'gray900', bg: 'white', largeText: true },
  { name: 'Heading H4', text: 'gray900', bg: 'white', largeText: true },
  
  // Links: primary orange on white
  { name: 'Link Text', text: 'primary', bg: 'white', largeText: false },
  { name: 'Link Hover', text: 'primaryHover', bg: 'white', largeText: false },
  
  // Footer: white text on navy
  { name: 'Footer Text', text: 'white', bg: 'secondary', largeText: false },
  { name: 'Footer Link', text: 'gray300', bg: 'secondary', largeText: false },
  { name: 'Footer Link Hover', text: 'footerLinkHover', bg: 'secondary', largeText: false },
  
  // Tags/Badges: white text on primary
  { name: 'Tag/Badge', text: 'white', bg: 'primary', largeText: false },
  { name: 'Tag/Badge Accent', text: 'white', bg: 'accent', largeText: false },
  
  // Success/Error/Warning states
  { name: 'Success Text', text: 'success', bg: 'white', largeText: false },
  { name: 'Error Text', text: 'error', bg: 'white', largeText: false },
  { name: 'Warning Text', text: 'warning', bg: 'white', largeText: false },
  { name: 'Info Text', text: 'info', bg: 'white', largeText: false },
  
  // Form inputs
  { name: 'Input Text', text: 'gray900', bg: 'white', largeText: false },
  { name: 'Input Placeholder', text: 'gray400', bg: 'white', largeText: false },
  { name: 'Input Label', text: 'gray700', bg: 'white', largeText: false },
  
  // Cards
  { name: 'Card Text on White', text: 'gray900', bg: 'white', largeText: false },
  { name: 'Card Text on Cream', text: 'gray900', bg: 'cream', largeText: false },
  { name: 'Card Secondary Text', text: 'gray600', bg: 'white', largeText: false },
  
  // Zodiac items
  { name: 'Zodiac Item Default', text: 'gray700', bg: 'gray100', largeText: false },
  { name: 'Zodiac Item Selected', text: 'white', bg: 'primary', largeText: false },
  
  // Astrologer cards
  { name: 'Astrologer Name', text: 'gray900', bg: 'white', largeText: true },
  { name: 'Astrologer Specialization', text: 'white', bg: 'primary', largeText: false },
  { name: 'Astrologer Experience', text: 'gray600', bg: 'white', largeText: false },
  
  // Panchang widget
  { name: 'Panchang Auspicious', text: 'success', bg: 'cream', largeText: false },
  { name: 'Panchang Inauspicious', text: 'error', bg: 'cream', largeText: false },
  { name: 'Panchang Label', text: 'gray700', bg: 'cream', largeText: false },
];

// Run audit
console.log('\n=== COLOR CONTRAST AUDIT ===\n');
console.log('WCAG AA Standards:');
console.log('- Normal text: 4.5:1 minimum');
console.log('- Large text (18px+): 3:1 minimum\n');

const results = {
  passed: [],
  failed: [],
};

colorCombinations.forEach(combo => {
  const textColor = colors[combo.text];
  const bgColor = colors[combo.bg];
  const ratio = getContrastRatio(textColor, bgColor);
  const result = meetsWCAG(ratio, combo.largeText);
  
  const status = result.passes ? '✓ PASS' : '✗ FAIL';
  const textType = combo.largeText ? 'Large' : 'Normal';
  
  console.log(`${status} | ${combo.name}`);
  console.log(`  Text: ${combo.text} (${textColor}) on ${combo.bg} (${bgColor})`);
  console.log(`  Ratio: ${result.ratio}:1 | Required: ${result.minRequired}:1 | Level: ${result.level} | Type: ${textType}`);
  console.log('');
  
  if (result.passes) {
    results.passed.push(combo);
  } else {
    results.failed.push({ ...combo, ratio: result.ratio, required: result.minRequired });
  }
});

// Summary
console.log('\n=== SUMMARY ===\n');
console.log(`Total combinations tested: ${colorCombinations.length}`);
console.log(`Passed: ${results.passed.length}`);
console.log(`Failed: ${results.failed.length}`);

if (results.failed.length > 0) {
  console.log('\n=== FAILED COMBINATIONS ===\n');
  results.failed.forEach(combo => {
    console.log(`✗ ${combo.name}`);
    console.log(`  ${combo.text} on ${combo.bg}`);
    console.log(`  Ratio: ${combo.ratio}:1 (Required: ${combo.required}:1)`);
    console.log('');
  });
  
  console.log('\n=== RECOMMENDATIONS ===\n');
  results.failed.forEach(combo => {
    console.log(`${combo.name}:`);
    if (combo.text.includes('gray') && parseFloat(combo.ratio) < combo.required) {
      console.log(`  - Use a darker gray shade for better contrast`);
    } else if (combo.text === 'primary' || combo.text === 'accent') {
      console.log(`  - Consider darkening the color or using it only for large text`);
    } else if (combo.bg.includes('Light')) {
      console.log(`  - Use darker text color on light backgrounds`);
    }
    console.log('');
  });
}

console.log('\nAudit complete!\n');

// Exit with error code if any tests failed
process.exit(results.failed.length > 0 ? 1 : 0);
