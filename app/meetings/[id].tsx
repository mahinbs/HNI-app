import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../../constants/theme';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function MeetingDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isRegistered, setIsRegistered] = useState(false);

  // Mock meeting data
  const meeting = {
    id: id as string,
    type: 'Roundtable',
    title: 'Scale-Up Strategy Discussion',
    description:
      'Join an intimate discussion with 10 select founders to discuss scaling challenges, operational excellence, and growth strategies. This session is designed for founders who are actively scaling their businesses and facing real challenges.\n\nWe will cover topics including team building, fundraising strategies, market expansion, and operational efficiency.',
    date: 'Dec 28, 2025',
    time: '6:00 PM IST',
    duration: '90 minutes',
    capacity: 10,
    registered: 7,
    host: {
      name: 'Priya Mehta',
      title: 'Founder & CEO, TechScale',
      bio: '15+ years in scaling tech companies. Built and exited 2 companies.',
    },
    agenda: [
      { time: '6:00 PM', item: 'Welcome & Introductions' },
      { time: '6:15 PM', item: 'Scaling Challenges Discussion' },
      { time: '6:45 PM', item: 'Case Study Presentation' },
      { time: '7:15 PM', item: 'Q&A and Networking' },
      { time: '7:30 PM', item: 'Closing Remarks' },
    ],
    attendees: [
      'Amit Sharma - EdTech Founder',
      'Vikram Singh - QSR Chain Owner',
      'Rajesh Kumar - Healthcare Tech',
      '+4 other verified founders',
    ],
  };

  const spotsLeft = meeting.capacity - meeting.registered;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Meeting Details"
          showBack
          onBackPress={() => router.back()}
          rightIcon="share-social"
          onRightPress={() => {}}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Meeting Header */}
          <GlassCard variant="heavy" style={styles.headerCard} shadow>
            <View style={styles.typeTag}>
              <Ionicons name="people-circle" size={16} color={COLORS.accent} />
              <Text style={styles.typeText}>{meeting.type}</Text>
            </View>
            <Text style={styles.title}>{meeting.title}</Text>

            <View style={styles.infoGrid}>
              <InfoItem icon="calendar-outline" label="Date" value={meeting.date} />
              <InfoItem icon="time-outline" label="Time" value={meeting.time} />
              <InfoItem icon="hourglass-outline" label="Duration" value={meeting.duration} />
              <InfoItem
                icon="people-outline"
                label="Spots Left"
                value={`${spotsLeft} of ${meeting.capacity}`}
              />
            </View>
          </GlassCard>

          {/* Host Info */}
          <GlassCard variant="medium" style={styles.hostCard}>
            <Text style={styles.sectionTitle}>Hosted By</Text>
            <View style={styles.hostInfo}>
              <View style={styles.hostAvatar}>
                <Ionicons name="person" size={32} color={COLORS.accent} />
              </View>
              <View style={styles.hostDetails}>
                <Text style={styles.hostName}>{meeting.host.name}</Text>
                <Text style={styles.hostTitle}>{meeting.host.title}</Text>
                <Text style={styles.hostBio}>{meeting.host.bio}</Text>
              </View>
            </View>
          </GlassCard>

          {/* Description */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>About This Session</Text>
            <Text style={styles.description}>{meeting.description}</Text>
          </GlassCard>

          {/* Agenda */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>Agenda</Text>
            {meeting.agenda.map((item, index) => (
              <View key={index} style={styles.agendaItem}>
                <View style={styles.agendaTime}>
                  <Ionicons name="time" size={16} color={COLORS.accent} />
                  <Text style={styles.agendaTimeText}>{item.time}</Text>
                </View>
                <Text style={styles.agendaText}>{item.item}</Text>
              </View>
            ))}
          </GlassCard>

          {/* Attendees */}
          <GlassCard variant="medium" style={styles.section}>
            <View style={styles.attendeesHeader}>
              <Text style={styles.sectionTitle}>Who's Attending</Text>
              <View style={styles.attendeesCount}>
                <Text style={styles.attendeesCountText}>{meeting.registered}</Text>
              </View>
            </View>
            {meeting.attendees.map((attendee, index) => (
              <View key={index} style={styles.attendeeItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                <Text style={styles.attendeeText}>{attendee}</Text>
              </View>
            ))}
          </GlassCard>

          {/* Action Buttons */}
          {!isRegistered ? (
            <View style={styles.actionButtons}>
              <GlassButton
                title={`Register Now (${spotsLeft} spots left)`}
                onPress={() => setIsRegistered(true)}
                variant="primary"
                size="large"
                icon="checkmark-circle"
                disabled={spotsLeft === 0}
              />
            </View>
          ) : (
            <GlassCard variant="heavy" style={styles.registeredCard}>
              <Ionicons name="checkmark-circle" size={48} color={COLORS.success} />
              <Text style={styles.registeredTitle}>You're Registered!</Text>
              <Text style={styles.registeredText}>
                Meeting link will be sent 30 minutes before the session
              </Text>
              <View style={{ height: SIZES.margin }} />
              <GlassButton
                title="Add to Calendar"
                onPress={() => {}}
                variant="outline"
                size="medium"
                icon="calendar"
              />
            </GlassCard>
          )}

          {/* Info */}
          <GlassCard variant="light" style={styles.infoCard}>
            <Ionicons name="shield-checkmark" size={20} color={COLORS.accent} />
            <Text style={styles.infoText}>
              All meetings are confidential. What's discussed stays in the room. NDA applies.
            </Text>
          </GlassCard>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const InfoItem: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <Ionicons name={icon} size={20} color={COLORS.accent} />
    <View style={styles.infoItemText}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.padding * 2,
  },
  headerCard: {
    margin: SIZES.padding,
  },
  typeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: SIZES.margin,
  },
  typeText: {
    fontSize: SIZES.tiny,
    color: COLORS.accent,
    fontWeight: '600',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SIZES.padding,
    lineHeight: 36,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
  },
  infoItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: SIZES.margin,
    borderRadius: SIZES.radius,
  },
  infoItemText: {
    marginLeft: 8,
    flex: 1,
  },
  infoLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
  },
  hostCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: SIZES.margin,
  },
  hostDetails: {
    flex: 1,
  },
  hostName: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  hostTitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  hostBio: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    lineHeight: 16,
  },
  section: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  description: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  agendaItem: {
    marginBottom: SIZES.margin,
  },
  agendaTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  agendaTimeText: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
    marginLeft: 6,
  },
  agendaText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 24,
  },
  attendeesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  attendeesCount: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  attendeesCountText: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
  },
  attendeeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  attendeeText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 12,
  },
  actionButtons: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  registeredCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    alignItems: 'center',
    paddingVertical: SIZES.padding * 1.5,
  },
  registeredTitle: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.success,
    marginTop: SIZES.margin,
    marginBottom: 8,
  },
  registeredText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.margin,
  },
  infoCard: {
    marginHorizontal: SIZES.padding,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginLeft: SIZES.margin,
  },
});

