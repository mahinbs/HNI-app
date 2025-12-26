import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

interface BadgeProps {
  type: 'verified' | 'elite' | 'chairman';
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

export const Badge: React.FC<BadgeProps> = ({ type, style, size = 'medium' }) => {
  const getBadgeConfig = () => {
    switch (type) {
      case 'chairman':
        return {
          label: "Chairman's Circle",
          color: COLORS.tierChairman,
          icon: 'star' as keyof typeof Ionicons.glyphMap,
        };
      case 'elite':
        return {
          label: 'Elite Member',
          color: COLORS.tierElite,
          icon: 'diamond' as keyof typeof Ionicons.glyphMap,
        };
      default:
        return {
          label: 'Verified Member',
          color: COLORS.tierVerified,
          icon: 'shield-checkmark' as keyof typeof Ionicons.glyphMap,
        };
    }
  };

  const config = getBadgeConfig();
  const sizeStyles = size === 'small' ? styles.small : size === 'large' ? styles.large : {};

  return (
    <View style={[styles.badge, { borderColor: config.color }, style, sizeStyles]}>
      <Ionicons
        name={config.icon}
        size={size === 'small' ? 12 : size === 'large' ? 20 : 16}
        color={config.color}
        style={styles.icon}
      />
      <Text style={[styles.text, { color: config.color }, sizeStyles]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: SIZES.tiny,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  small: {
    fontSize: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  large: {
    fontSize: SIZES.small,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

