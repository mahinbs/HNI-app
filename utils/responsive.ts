import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 12/13)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Responsive scaling
export const scale = (size: number): number => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  return Math.round(size * scale);
};

export const verticalScale = (size: number): number => {
  const scale = SCREEN_HEIGHT / BASE_HEIGHT;
  return Math.round(size * scale);
};

export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

// Screen size helpers
export const isSmallScreen = SCREEN_WIDTH < 375;
export const isMediumScreen = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 768;
export const isLargeScreen = SCREEN_WIDTH >= 768;
export const isTablet = SCREEN_WIDTH >= 768;

// Responsive font sizes
export const getResponsiveFontSize = (size: number): number => {
  if (isSmallScreen) {
    return size * 0.9;
  }
  if (isLargeScreen) {
    return size * 1.1;
  }
  return size;
};

// Responsive spacing
export const getResponsiveSpacing = (size: number): number => {
  if (isSmallScreen) {
    return size * 0.85;
  }
  if (isLargeScreen) {
    return size * 1.15;
  }
  return size;
};

export const screenWidth = SCREEN_WIDTH;
export const screenHeight = SCREEN_HEIGHT;

