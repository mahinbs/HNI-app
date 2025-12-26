export const COLORS = {
  // Primary Colors
  primary: '#000000',
  secondary: '#1A1A1A',
  accent: '#D4AF37', // Gold
  accentDark: '#B8941F',
  
  // Background
  background: '#000000',
  backgroundDark: '#0A0A0A',
  surface: '#1A1A1A',
  surfaceLight: '#2A2A2A',
  
  // Text
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textMuted: '#707070',
  
  // Status
  success: '#00C853',
  error: '#FF3B30',
  warning: '#FFB800',
  info: '#0A84FF',
  
  // Glassmorphism
  glassBackground: 'rgba(255, 255, 255, 0.05)',
  glassBorder: 'rgba(212, 175, 55, 0.2)',
  
  // Tiers
  tierVerified: '#4A90E2',
  tierElite: '#D4AF37',
  tierChairman: '#FFD700',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  semibold: 'System',
  bold: 'System',
};

export const SIZES = {
  // Font sizes
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  body: 16,
  small: 14,
  tiny: 12,
  
  // Spacing
  padding: 24,
  margin: 16,
  radius: 12,
  
  // Component sizes
  buttonHeight: 56,
  inputHeight: 56,
  iconSize: 24,
  avatarSize: 48,
};

export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  heavy: {
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const GLASSMORPHISM = {
  light: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  medium: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  heavy: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(212, 175, 55, 0.35)',
  },
};

export default { COLORS, FONTS, SIZES, SHADOWS, GLASSMORPHISM };

