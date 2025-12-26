import Ionicons from '@expo/vector-icons/Ionicons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { COLORS, GLASSMORPHISM, SIZES } from '../constants/theme';

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GlassButton: React.FC<GlassButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  style,
  fullWidth = true,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const shimmer = useSharedValue(0);

  React.useEffect(() => {
    if (variant === 'primary') {
      shimmer.value = withTiming(1, { duration: 2000 }, () => {
        shimmer.value = 0;
      });
    }
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(shimmer.value, [0, 1], [-100, 100]);
    return {
      transform: [{ translateX }],
    };
  });

  const getButtonHeight = (): number => {
    switch (size) {
      case 'small':
        return 44;
      case 'large':
        return SIZES.buttonHeight;
      default:
        return 50;
    }
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
      textAlign: 'center',
    };

    switch (size) {
      case 'small':
        return { ...baseStyle, fontSize: SIZES.small };
      case 'large':
        return { ...baseStyle, fontSize: SIZES.body + 2 };
      default:
        return { ...baseStyle, fontSize: SIZES.body };
    }
  };

  const getIconSize = (): number => {
    switch (size) {
      case 'small':
        return 18;
      case 'large':
        return 24;
      default:
        return 20;
    }
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 12, stiffness: 400 });
    opacity.value = withTiming(0.9, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 400 });
    opacity.value = withTiming(1, { duration: 150 });
  };

  const renderPrimary = () => (
    <View style={[styles.buttonContainer, { height: getButtonHeight() }]}>
      <LinearGradient
        colors={[COLORS.accent, COLORS.accentDark, COLORS.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      >
        {/* Shimmer effect */}
        <Animated.View
          style={[
            styles.shimmer,
            shimmerStyle,
            {
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
            },
          ]}
        />
        {/* Glass overlay */}
        <BlurView intensity={25} tint="light" style={StyleSheet.absoluteFill} />
        {/* Content */}
        <View style={styles.content}>
          {loading ? (
            <ActivityIndicator color={COLORS.primary} size="small" />
          ) : (
            <>
              {icon && (
                <Ionicons
                  name={icon}
                  size={getIconSize()}
                  color={COLORS.primary}
                  style={styles.icon}
                />
              )}
              <Text style={[getTextStyle(), { color: COLORS.primary, fontWeight: '700' }]}>
                {title}
              </Text>
            </>
          )}
        </View>
      </LinearGradient>
    </View>
  );

  const renderSecondary = () => (
    <View style={[styles.buttonContainer, styles.secondaryContainer, { height: getButtonHeight() }]}>
      <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, GLASSMORPHISM.medium]} />
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={COLORS.text} size="small" />
        ) : (
          <>
            {icon && (
              <Ionicons
                name={icon}
                size={getIconSize()}
                color={COLORS.text}
                style={styles.icon}
              />
            )}
            <Text style={[getTextStyle(), { color: COLORS.text }]}>{title}</Text>
          </>
        )}
      </View>
    </View>
  );

  const renderOutline = () => (
    <View style={[styles.buttonContainer, styles.outlineContainer, { height: getButtonHeight() }]}>
      <BlurView intensity={15} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, styles.outlineBorder]} />
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={COLORS.accent} size="small" />
        ) : (
          <>
            {icon && (
              <Ionicons
                name={icon}
                size={getIconSize()}
                color={COLORS.accent}
                style={styles.icon}
              />
            )}
            <Text style={[getTextStyle(), { color: COLORS.accent }]}>{title}</Text>
          </>
        )}
      </View>
    </View>
  );

  return (
    <Animated.View
      style={[
        animatedStyle,
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      <AnimatedTouchable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={1}
        style={[
          styles.button,
          disabled && styles.disabled,
        ]}
      >
        {variant === 'primary' && renderPrimary()}
        {variant === 'secondary' && renderSecondary()}
        {variant === 'outline' && renderOutline()}
      </AnimatedTouchable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 44,
  },
  secondaryContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  outlineContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  outlineBorder: {
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    borderRadius: SIZES.radius,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.padding,
    zIndex: 10,
    height: '100%',
    width: '100%',
  },
  icon: {
    marginRight: 8,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '50%',
    opacity: 0.5,
  },
  disabled: {
    opacity: 0.5,
  },
});
