export const COLORS = {
  // Backgrounds
  background: '#0B0F19',
  surface: '#151D2F',
  surfaceLight: '#1E293B',
  surfaceCard: '#182234',
  border: '#24324D',
  borderLight: '#334155',

  // Primary brand palette (Vibrant Indigo / Violet / Cyan)
  primary: '#6366F1',
  primaryHover: '#4F46E5',
  primaryLight: '#EEF2FF',
  primaryGlow: 'rgba(99, 102, 241, 0.25)',
  accent: '#06B6D4',
  accentGlow: 'rgba(6, 182, 212, 0.25)',

  // Semantic & Priorities
  success: '#10B981',
  successLight: 'rgba(16, 185, 129, 0.15)',
  warning: '#F59E0B',
  warningLight: 'rgba(245, 158, 11, 0.15)',
  danger: '#EF4444',
  dangerLight: 'rgba(239, 68, 68, 0.15)',

  // Priority color maps
  priority: {
    high: {
      color: '#EF4444',
      bg: 'rgba(239, 68, 68, 0.15)',
      border: 'rgba(239, 68, 68, 0.3)',
      label: 'High',
    },
    medium: {
      color: '#F59E0B',
      bg: 'rgba(245, 158, 11, 0.15)',
      border: 'rgba(245, 158, 11, 0.3)',
      label: 'Med',
    },
    low: {
      color: '#10B981',
      bg: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(16, 185, 129, 0.3)',
      label: 'Low',
    },
  },

  // Category tags with icon names & colors
  categories: {
    Work: { color: '#6366F1', bg: 'rgba(99, 102, 241, 0.15)', icon: 'briefcase-outline' },
    Personal: { color: '#EC4899', bg: 'rgba(236, 72, 153, 0.15)', icon: 'person-outline' },
    Shopping: { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)', icon: 'cart-outline' },
    Health: { color: '#10B981', bg: 'rgba(16, 185, 129, 0.15)', icon: 'fitness-outline' },
    General: { color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.15)', icon: 'grid-outline' },
  },

  // Typography
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textDisabled: '#475569',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
  glow: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};
