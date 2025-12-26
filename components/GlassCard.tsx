import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { COLORS, SIZES, GLASSMORPHISM, SHADOWS } from '../constants/theme';
import { isSmallScreen } from '../utils/responsive';

interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'light' | 'medium' | 'heavy';
  style?: ViewStyle;
  shadow?: boolean;
  animated?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'medium',
  style,
  shadow = false,
  animated = true,
  delay = 0,
}) => {
  const CardWrapper = animated ? Animated.View : View;
  const enteringAnimation = animated ? FadeInDown.delay(delay).springify() : undefined;

  return (
    <CardWrapper
      entering={enteringAnimation}
      style={[
        styles.card,
        GLASSMORPHISM[variant],
        shadow && SHADOWS.medium,
        isSmallScreen && styles.cardSmall,
        style,
      ]}
    >
      {children}
    </CardWrapper>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
  },
  cardSmall: {
    padding: SIZES.padding * 0.85,
    borderRadius: SIZES.radius * 0.9,
  },
});
