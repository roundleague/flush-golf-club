export const COLORS = {
  background: '#0A0907',
  surface: '#161412',
  surfaceElevated: '#1E1B18',
  card: '#1A1714',
  cardBorder: '#2C2925',
  primary: '#C9901A',
  primaryLight: '#E8A820',
  primaryMuted: '#8A6310',
  gold: '#C9901A',
  goldLight: '#F0C060',
  goldDim: '#7A5A10',
  text: '#F5F0E8',
  textSecondary: '#B0A898',
  textMuted: '#6B6258',
  border: '#252220',
  borderLight: '#302D29',
  success: '#4ADE80',
  successDim: '#166534',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.65)',
  overlayDark: 'rgba(0,0,0,0.82)',
} as const;

export const FONTS = {
  thin: '200',
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const SHADOW = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.55,
    shadowRadius: 20,
    elevation: 14,
  },
} as const;
