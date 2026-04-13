/**
 * Design System Tokens - Foundlab
 * Paleta "Tech Luxe" centralizada para manutenção fácil
 * Todos os valores em um lugar para consistência visual
 */

// ============================================================================
// COLOR PALETTE - Tech Luxe
// ============================================================================

export const colors = {
  // Primary - Preto sofisticado
  primary: {
    50: '#F5F5F5',
    100: '#EBEBEB',
    200: '#D7D7D7',
    300: '#C3C3C3',
    400: '#A0A0A0',
    500: '#808080',
    600: '#404040',
    700: '#0F0F0F',
    800: '#0A0A0A', // Main
    900: '#050505',
  },

  // Accent - Rosa Neon
  accent: {
    50: '#FFF5FA',
    100: '#FFEBF5',
    200: '#FFCCE8',
    300: '#FFADDB',
    400: '#FF6FB5',
    500: '#FF2D8F',
    600: '#EC95C4', // Main
    700: '#D84BA3',
    800: '#C40582',
    900: '#9D0569',
  },

  // Tech - Azul profundo
  tech: {
    50: '#F0F4FF',
    100: '#E1E9FF',
    200: '#C3D3FF',
    300: '#A5BDFF',
    400: '#6987FF',
    500: '#4F46E5', // Main
    600: '#4338CA',
    700: '#3730A3',
    800: '#2E2773',
    900: '#251E42',
  },

  // Accent - Ciano
  cyan: {
    50: '#F0FFFF',
    100: '#E0FFFF',
    200: '#CCFFFF',
    300: '#99FFFF',
    400: '#66FFFF',
    500: '#00E5FF',
    600: '#00D9FF', // Main
    700: '#00B8CC',
    800: '#009393',
    900: '#006B66',
  },

  // Semantic - Neutros
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
  },

  // Semantic - Estados
  semantic: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  fontFamily: {
    sans: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    serif:
      '"Geist Serif", Georgia, "Times New Roman", Times, serif',
    mono: '"Geist Mono", SFMono, Menlo, monospace',
  },

  // Escada harmônica (modular scale 1.125)
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.266rem', // 20px (16 * 1.125)
    '2xl': '1.424rem', // 23px
    '3xl': '1.602rem', // 26px
    '4xl': '1.802rem', // 29px
    '5xl': '2.027rem', // 32px
    '6xl': '2.281rem', // 37px
    '7xl': '2.566rem', // 41px
    '8xl': '2.887rem', // 46px
  },

  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

// ============================================================================
// SPACING - Sistema base 4px
// ============================================================================

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
  36: '144px',
  40: '160px',
  44: '176px',
  48: '192px',
  52: '208px',
  56: '224px',
  60: '240px',
  64: '256px',
  72: '288px',
  80: '320px',
  96: '384px',
} as const;

// ============================================================================
// SHADOWS - Sistema de profundidade
// ============================================================================

export const shadows = {
  none: 'none',
  // Subtle shadows
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  
  // Glow effects with accent colors
  'glow-pink': '0 0 20px rgba(236, 168, 214, 0.3), 0 0 40px rgba(236, 168, 214, 0.15)',
  'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.3), 0 0 40px rgba(0, 217, 255, 0.15)',
  'glow-tech': '0 0 20px rgba(79, 70, 229, 0.3), 0 0 40px rgba(79, 70, 229, 0.15)',
  
  // Inner shadows
  'inner-subtle': 'inset 0 1px 2px 0 rgba(255, 255, 255, 0.05)',
  'inner-accent': 'inset 0 0 30px rgba(236, 168, 214, 0.05), inset 0 0 60px rgba(236, 168, 214, 0.02)',
} as const;

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const borderRadius = {
  none: '0px',
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '9999px',
} as const;

// ============================================================================
// TRANSITIONS & ANIMATIONS
// ============================================================================

export const transitions = {
  durations: {
    fastest: '50ms',
    faster: '100ms',
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '700ms',
    slowest: '1000ms',
  },

  timingFunctions: {
    // Linear
    linear: 'linear',
    
    // Standard easing
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Spring physics (overshoot)
    springSmall: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    springMedium: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Main spring
    springLarge: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    
    // Custom
    smooth: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    smoothAccel: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    smoothDecel: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
} as const;

// ============================================================================
// BREAKPOINTS - Mobile-first
// ============================================================================

export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// ============================================================================
// Z-INDEX SCALE
// ============================================================================

export const zIndex = {
  hide: '-1',
  base: '0',
  dropdown: '1000',
  sticky: '1020',
  fixed: '1030',
  modal: '1040',
  popover: '1050',
  tooltip: '1060',
  notification: '1070',
} as const;

// ============================================================================
// OPACITY SCALE
// ============================================================================

export const opacity = {
  0: '0',
  5: '0.05',
  10: '0.1',
  20: '0.2',
  25: '0.25',
  30: '0.3',
  40: '0.4',
  50: '0.5',
  60: '0.6',
  70: '0.7',
  75: '0.75',
  80: '0.8',
  90: '0.9',
  95: '0.95',
  100: '1',
} as const;

// ============================================================================
// PRESET COMBINATIONS (Utilities)
// ============================================================================

export const presets = {
  // Card styles
  cardBase: {
    backgroundColor: colors.neutral.black,
    borderRadius: borderRadius.xl,
    border: `1px solid rgba(255, 255, 255, 0.1)`,
    padding: spacing[6],
  },

  // Button base
  buttonBase: {
    fontWeight: typography.fontWeight.medium,
    fontSize: typography.fontSize.sm,
    padding: `${spacing[2]} ${spacing[4]}`,
    borderRadius: borderRadius.lg,
    transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
    cursor: 'pointer',
  },

  // Link styles
  linkBase: {
    color: colors.accent[600],
    textDecoration: 'underline',
    transition: `color ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
  },

  // Focus ring
  focusRing: {
    outline: 'none',
    boxShadow: `0 0 0 3px ${colors.neutral.black}, 0 0 0 5px ${colors.accent[600]}`,
  },

  // Smooth transition
  smoothTransition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
} as const;

// ============================================================================
// EXPORT DEFAULT CONFIG
// ============================================================================

export const designSystem = {
  colors,
  typography,
  spacing,
  shadows,
  borderRadius,
  transitions,
  breakpoints,
  zIndex,
  opacity,
  presets,
} as const;

export default designSystem;
