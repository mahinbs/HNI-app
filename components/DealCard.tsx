import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { COLORS, SIZES } from '../constants/theme';
import { isSmallScreen } from '../utils/responsive';
import { Badge } from './Badge';
import { GlassCard } from './GlassCard';

interface Deal {
  id: string;
  title: string;
  type: string;
  description: string;
  valueRange: string;
  posterName: string;
  posterTier: 'verified' | 'elite' | 'chairman';
  postedDate: string;
  industry: string;
}

interface DealCardProps {
  deal: Deal;
  onPress: () => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onPress }) => {
  return (
    <Animated.View entering={FadeInDown.springify()}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <GlassCard variant="medium" style={styles.card} shadow animated>
        <View style={styles.header}>
          <View style={styles.typeContainer}>
            <Ionicons name="briefcase" size={16} color={COLORS.accent} />
            <Text style={styles.type}>{deal.type}</Text>
          </View>
          <Text style={styles.date}>{deal.postedDate}</Text>
        </View>

        <Text style={styles.title}>{deal.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {deal.description}
        </Text>

        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Ionicons name="cash-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>{deal.valueRange}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="business-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>{deal.industry}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.posterName}>{deal.posterName}</Text>
          <Badge type={deal.posterTier} size="small" />
        </View>
      </GlassCard>
    </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: SIZES.margin,
    padding: isSmallScreen ? SIZES.padding * 0.85 : SIZES.padding,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  type: {
    fontSize: SIZES.tiny,
    color: COLORS.accent,
    fontWeight: '600',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  date: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
  },
  title: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  description: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  posterName: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
  },
});

