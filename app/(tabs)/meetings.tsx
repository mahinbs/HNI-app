import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { MeetingCard } from '../../components/MeetingCard';
import { COLORS, SIZES } from '../../constants/theme';

const MOCK_MEETINGS = [
  {
    id: '1',
    type: 'Roundtable',
    title: 'Scale-Up Strategy Discussion',
    description: 'Intimate discussion with 10 select founders on scaling challenges',
    date: 'Dec 28, 2025',
    time: '6:00 PM IST',
    capacity: 10,
    registered: 7,
    host: 'Priya Mehta',
  },
  {
    id: '2',
    type: 'Growth Hotseat',
    title: 'Market Expansion to US',
    description: 'Founder presents expansion strategy, group provides solutions',
    date: 'Dec 30, 2025',
    time: '7:00 PM IST',
    capacity: 15,
    registered: 12,
    host: 'Vikram Singh',
  },
  {
    id: '3',
    type: 'Investor Room',
    title: 'Live Pitch Sessions',
    description: 'Present to real HNIs and angel investors',
    date: 'Jan 5, 2026',
    time: '5:00 PM IST',
    capacity: 20,
    registered: 20,
    host: 'EliteSphere Team',
  },
  {
    id: '4',
    type: 'Roundtable',
    title: 'AI in Business Operations',
    description: 'How founders are leveraging AI for efficiency',
    date: 'Jan 8, 2026',
    time: '6:30 PM IST',
    capacity: 10,
    registered: 4,
    host: 'Amit Sharma',
  },
];

const TAB_OPTIONS = ['Upcoming', 'Past', 'My Meetings'];

export default function MeetingsScreen() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState('Upcoming');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Board Meetings"
          subtitle="Exclusive sessions"
          rightIcon="information-circle"
          onRightPress={() => {}}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}
        >
          {/* Tabs */}
          <View style={styles.tabsSection}>
            <View style={styles.tabsContainer}>
              {TAB_OPTIONS.map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setSelectedTab(tab)}
                  style={[
                    styles.tab,
                    selectedTab === tab && styles.tabActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      selectedTab === tab && styles.tabTextActive,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Stats Card */}
          <GlassCard variant="heavy" style={styles.statsCard} shadow>
            <View style={styles.statsHeader}>
              <Ionicons name="calendar" size={24} color={COLORS.accent} />
              <Text style={styles.statsTitle}>Your Meeting Activity</Text>
            </View>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>8</Text>
                <Text style={styles.statLabel}>Attended</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Upcoming</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Available</Text>
              </View>
            </View>
          </GlassCard>

          {/* Meeting Types Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Meeting Types</Text>
            <MeetingTypeCard
              icon="people-circle"
              title="Roundtable"
              description="10 seats only • Intimate discussion"
              color={COLORS.tierVerified}
            />
            <MeetingTypeCard
              icon="flame"
              title="Growth Hotseat"
              description="15 seats • One founder, group solves"
              color={COLORS.tierElite}
            />
            <MeetingTypeCard
              icon="briefcase"
              title="Investor Room"
              description="20 seats • Pitch to HNIs live"
              color={COLORS.tierChairman}
            />
          </View>

          {/* Meetings List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Sessions</Text>
            {MOCK_MEETINGS.map((meeting) => (
              <MeetingCard
                key={meeting.id}
                meeting={meeting}
                onPress={() => router.push(`/meetings/${meeting.id}`)}
              />
            ))}
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const MeetingTypeCard: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
}> = ({ icon, title, description, color }) => (
  <GlassCard variant="light" style={styles.meetingTypeCard}>
    <View style={[styles.iconCircle, { backgroundColor: `${color}20` }]}>
      <Ionicons name={icon} size={24} color={color} />
    </View>
    <View style={styles.meetingTypeInfo}>
      <Text style={styles.meetingTypeTitle}>{title}</Text>
      <Text style={styles.meetingTypeDescription}>{description}</Text>
    </View>
    <Ionicons name="arrow-forward" size={20} color={COLORS.textMuted} />
  </GlassCard>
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
  tabsSection: {
    backgroundColor: COLORS.background,
    paddingVertical: SIZES.margin,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: SIZES.padding,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: SIZES.radius,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: SIZES.radius - 2,
  },
  tabActive: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  tabText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.accent,
  },
  statsCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  statsTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: SIZES.margin,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: SIZES.margin,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  section: {
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.margin,
  },
  meetingTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.margin,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  meetingTypeInfo: {
    flex: 1,
  },
  meetingTypeTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  meetingTypeDescription: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
});

