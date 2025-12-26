import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { GlassCard } from './GlassCard';

interface Meeting {
  id: string;
  type: string;
  title: string;
  description: string;
  date: string;
  time: string;
  capacity: number;
  registered: number;
  host: string;
}

interface MeetingCardProps {
  meeting: Meeting;
  onPress: () => void;
}

export const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, onPress }) => {
  const spotsLeft = meeting.capacity - meeting.registered;
  const isFull = spotsLeft <= 0;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} disabled={isFull}>
      <GlassCard variant="medium" style={styles.card} shadow>
        <View style={styles.header}>
          <View style={styles.typeTag}>
            <Ionicons name="people-circle" size={16} color={COLORS.accent} />
            <Text style={styles.type}>{meeting.type}</Text>
          </View>
          {isFull && (
            <View style={styles.fullTag}>
              <Text style={styles.fullText}>FULL</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{meeting.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {meeting.description}
        </Text>

        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.infoText}>{meeting.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.infoText}>{meeting.time}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.host}>Hosted by {meeting.host}</Text>
            <Text style={styles.capacity}>
              {spotsLeft > 0 ? `${spotsLeft} spots left` : 'No spots available'}
            </Text>
          </View>
          <View style={styles.capacityIndicator}>
            <Text style={styles.capacityText}>
              {meeting.registered}/{meeting.capacity}
            </Text>
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: SIZES.margin,
    marginLeft: SIZES.padding,
    marginRight: SIZES.padding,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeTag: {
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
  fullTag: {
    backgroundColor: 'rgba(255, 59, 48, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  fullText: {
    fontSize: SIZES.tiny,
    color: COLORS.error,
    fontWeight: '700',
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
    marginBottom: 16,
  },
  infoContainer: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  host: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  capacity: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
  },
  capacityIndicator: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  capacityText: {
    fontSize: SIZES.small,
    color: COLORS.accent,
    fontWeight: '700',
  },
});

