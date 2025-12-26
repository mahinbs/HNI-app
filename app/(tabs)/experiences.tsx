import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    FadeInDown,
    FadeInUp,
} from 'react-native-reanimated';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';
import { screenWidth } from '../../utils/responsive';

export default function ExperiencesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Elite Experiences"
          subtitle="Exclusive events for verified members"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Flagship Event */}
          <Animated.View entering={FadeInUp.delay(100)}>
            <GlassCard variant="heavy" style={styles.flagshipCard} shadow>
              <View style={styles.flagshipImageContainer}>
                <View style={styles.flagshipImagePlaceholder}>
                  <Ionicons name="business" size={64} color={COLORS.accent} />
                </View>
                <LinearGradient
                  colors={['rgba(0, 0, 0, 0.6)', 'transparent']}
                  style={styles.flagshipGradient}
                />
                <View style={styles.flagshipBadge}>
                  <Text style={styles.flagshipBadgeText}>FLAGSHIP EVENT</Text>
                </View>
              </View>
              <View style={styles.flagshipContent}>
                <Text style={styles.flagshipTitle}>InnerCircle Global Summit 2025</Text>
                <View style={styles.flagshipInfo}>
                  <View style={styles.infoItem}>
                    <Ionicons name="location" size={18} color={COLORS.accent} />
                    <Text style={styles.infoText}>Burj Khalifa, Dubai, UAE</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Ionicons name="calendar" size={18} color={COLORS.accent} />
                    <Text style={styles.infoText}>October 15-17, 2025</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Ionicons name="people" size={18} color={COLORS.accent} />
                    <Text style={styles.infoText}>Limited to 200 verified founders</Text>
                  </View>
                </View>
                <Text style={styles.flagshipDescription}>
                  Three days of high-level networking, strategic partnerships, and exclusive
                  deal-making opportunities. Connect with UHNIs, international investors, and
                  proven operators in a luxury setting.
                </Text>
                <View style={styles.flagshipActions}>
                  <View style={styles.flagshipActionButton}>
                    <GlassButton
                      title="Reserve Your Spot"
                      onPress={() => {}}
                      variant="primary"
                      size="large"
                      icon="checkmark-circle"
                      fullWidth={true}
                    />
                  </View>
                  <View style={{ height: SIZES.margin }} />
                  <View style={styles.flagshipActionButton}>
                    <GlassButton
                      title="View Agenda"
                      onPress={() => {}}
                      variant="outline"
                      size="large"
                      icon="document-text"
                      fullWidth={true}
                    />
                  </View>
                </View>
              </View>
            </GlassCard>
          </Animated.View>

          {/* Upcoming Events */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <View style={styles.eventsGrid}>
              {[
                {
                  title: 'Private Dinner: Mumbai',
                  date: 'April 5, 2025',
                  location: 'The Taj Mahal Palace',
                  seats: '12/20',
                  tier: 'Royal & Chairman',
                },
                {
                  title: 'Singapore Networking Retreat',
                  date: 'May 20-22, 2025',
                  location: 'Marina Bay Sands',
                  seats: '45/60',
                  tier: 'All Tiers',
                },
                {
                  title: 'Investor Roundtable: Bangalore',
                  date: 'June 8, 2025',
                  location: 'ITC Gardenia',
                  seats: '8/15',
                  tier: 'Chairman Only',
                },
              ].map((event, idx) => (
                <Animated.View
                  key={idx}
                  entering={FadeInDown.delay(200 + idx * 100)}
                >
                  <TouchableOpacity activeOpacity={0.9}>
                    <GlassCard variant="medium" style={styles.eventCard} shadow>
                      <View style={styles.eventImageContainer}>
                        <View style={styles.eventImagePlaceholder}>
                          <Ionicons name="restaurant" size={40} color={COLORS.accent} />
                        </View>
                        <View style={styles.eventTierBadge}>
                          <Text style={styles.eventTierText}>{event.tier}</Text>
                        </View>
                      </View>
                      <View style={styles.eventContent}>
                        <Text style={styles.eventTitle}>{event.title}</Text>
                        <View style={styles.eventDetails}>
                          <View style={styles.eventDetailItem}>
                            <Ionicons name="calendar-outline" size={14} color={COLORS.textSecondary} />
                            <Text style={styles.eventDetailText}>{event.date}</Text>
                          </View>
                          <View style={styles.eventDetailItem}>
                            <Ionicons name="location-outline" size={14} color={COLORS.textSecondary} />
                            <Text style={styles.eventDetailText}>{event.location}</Text>
                          </View>
                          <View style={styles.eventDetailItem}>
                            <Ionicons name="people-outline" size={14} color={COLORS.textSecondary} />
                            <Text style={styles.eventDetailText}>{event.seats} seats filled</Text>
                          </View>
                        </View>
                        <GlassButton
                          title="Register Now"
                          onPress={() => {}}
                          variant="primary"
                          size="medium"
                          icon="checkmark-circle"
                          fullWidth={true}
                        />
                      </View>
                    </GlassCard>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Past Events */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past Events</Text>
            <View style={styles.pastEventsGrid}>
              {[
                { title: 'Dubai Summit 2024', attendees: '180' },
                { title: 'Mumbai Private Dinner', attendees: '25' },
                { title: 'Singapore Retreat 2024', attendees: '65' },
                { title: 'Bangalore Investor Meet', attendees: '40' },
              ].map((past, idx) => (
                <Animated.View
                  key={idx}
                  entering={FadeInUp.delay(400 + idx * 50)}
                >
                  <TouchableOpacity activeOpacity={0.9}>
                    <GlassCard variant="light" style={styles.pastEventCard}>
                      <View style={styles.pastEventImageContainer}>
                        <View style={styles.pastEventImagePlaceholder}>
                          <Ionicons name="calendar" size={32} color={COLORS.accent} />
                        </View>
                        <LinearGradient
                          colors={['transparent', 'rgba(0, 0, 0, 0.8)']}
                          style={styles.pastEventGradient}
                        />
                        <View style={styles.pastEventOverlay}>
                          <Text style={styles.pastEventTitle}>{past.title}</Text>
                          <Text style={styles.pastEventAttendees}>
                            {past.attendees} attendees
                          </Text>
                        </View>
                      </View>
                    </GlassCard>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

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
  flagshipCard: {
    margin: SIZES.padding,
    overflow: 'hidden',
  },
  flagshipImageContainer: {
    height: 180,
    minHeight: 150,
    position: 'relative',
    marginBottom: SIZES.padding,
  },
  flagshipImagePlaceholder: {
    flex: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flagshipGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  flagshipBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  flagshipBadgeText: {
    fontSize: SIZES.tiny,
    color: COLORS.accent,
    fontWeight: '700',
    letterSpacing: 1,
  },
  flagshipContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
  },
  flagshipTitle: {
    fontSize: screenWidth < 400 ? SIZES.h3 : SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  flagshipInfo: {
    marginBottom: SIZES.margin,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  flagshipDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SIZES.padding,
  },
  flagshipActions: {
    flexDirection: 'column',
    width: '100%',
  },
  flagshipActionButton: {
    width: '100%',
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
  eventsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    gap: SIZES.margin,
  },
  eventCard: {
    width: screenWidth < 400 ? '100%' : '47%',
    maxWidth: 400,
    overflow: 'hidden',
    height: screenWidth < 400 ? 380 : 360,
    minHeight: screenWidth < 400 ? 380 : 360,
    flexDirection: 'column',
  },
  eventImageContainer: {
    height: 140,
    minHeight: 140,
    position: 'relative',
    marginBottom: SIZES.margin,
  },
  eventImagePlaceholder: {
    flex: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventTierBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  eventTierText: {
    fontSize: 10,
    color: COLORS.accent,
    fontWeight: '700',
  },
  eventContent: {
    paddingHorizontal: SIZES.margin,
    paddingBottom: SIZES.margin,
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 0,
  },
  eventTitle: {
    fontSize: screenWidth < 400 ? SIZES.small : SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
    flexShrink: 1,
  },
  eventDetails: {
    marginBottom: SIZES.margin,
    gap: 6,
    flexGrow: 1,
    minHeight: 60,
  },
  eventDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventDetailText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 6,
  },
  pastEventsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    gap: SIZES.margin,
  },
  pastEventCard: {
    width: screenWidth < 400 ? '100%' : '47%',
    maxWidth: 400,
    overflow: 'hidden',
    height: screenWidth < 400 ? 200 : 180,
    minHeight: screenWidth < 400 ? 200 : 180,
  },
  pastEventImageContainer: {
    height: screenWidth < 400 ? 160 : 140,
    minHeight: screenWidth < 400 ? 160 : 140,
    position: 'relative',
    flex: 1,
  },
  pastEventImagePlaceholder: {
    flex: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pastEventGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  pastEventOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SIZES.margin,
  },
  pastEventTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  pastEventAttendees: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
});

