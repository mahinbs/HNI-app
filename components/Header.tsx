import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { COLORS, SIZES } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const isSmallScreen = width < 375;

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  showProfile?: boolean;
  onProfilePress?: () => void;
  profileInitials?: string;
  profileTier?: 'verified' | 'elite' | 'chairman';
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack,
  onBackPress,
  rightIcon,
  onRightPress,
  showProfile,
  onProfilePress,
  profileInitials = 'AK',
  profileTier = 'elite',
}) => {
  const getTierColor = () => {
    switch (profileTier) {
      case 'chairman':
        return COLORS.tierChairman;
      case 'elite':
        return COLORS.tierElite;
      default:
        return COLORS.tierVerified;
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.leftContainer}>
        {showBack && onBackPress && (
          <TouchableOpacity onPress={onBackPress} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={isSmallScreen ? 20 : 24} color={COLORS.accent} />
          </TouchableOpacity>
        )}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, isSmallScreen && styles.titleSmall]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.subtitle, isSmallScreen && styles.subtitleSmall]} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.rightContainer}>
        {rightIcon && onRightPress && (
          <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
            <Ionicons name={rightIcon} size={isSmallScreen ? 20 : 24} color={COLORS.accent} />
          </TouchableOpacity>
        )}
        {showProfile && onProfilePress && (
          <Animated.View entering={FadeInRight.delay(200)}>
            <TouchableOpacity onPress={onProfilePress} style={styles.profileButton}>
              <LinearGradient
                colors={[getTierColor(), getTierColor() + 'DD']}
                style={styles.profileAvatar}
              >
                <Text style={styles.profileInitials}>{profileInitials}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Math.max(SIZES.padding, 16),
    paddingVertical: SIZES.margin,
    minHeight: 60,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 4,
    marginRight: SIZES.margin / 2,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  titleSmall: {
    fontSize: SIZES.h4,
  },
  subtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  subtitleSmall: {
    fontSize: SIZES.tiny,
  },
  profileButton: {
    marginLeft: 8,
  },
  profileAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  profileInitials: {
    fontSize: SIZES.small,
    fontWeight: '800',
    color: COLORS.primary,
  },
});
