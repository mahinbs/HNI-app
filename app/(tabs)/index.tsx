import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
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
import { Badge } from '../../components/Badge';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header with Profile */}
          <Header
            title="Dashboard"
            subtitle="Your private boardroom awaits"
            rightIcon="notifications"
            onRightPress={() => {}}
            showProfile
            onProfilePress={() => router.push('/(tabs)/profile')}
            profileInitials="AK"
            profileTier="chairman"
          />

          {/* Welcome Header */}
          <View style={styles.welcomeHeader}>
            <View>
              <Text style={styles.greeting}>Welcome Back,</Text>
              <Text style={styles.userName}>Arjun Kapoor</Text>
            </View>
          </View>

          {/* Stats Grid */}
          <Animated.View entering={FadeInUp.delay(100)}>
            <View style={styles.statsGrid}>
              {[
                { icon: 'briefcase', label: 'Active Deals', value: '24', trend: '+12%', color: COLORS.success },
                { icon: 'people', label: 'Network Connections', value: '156', trend: '+8', color: COLORS.success },
                { icon: 'calendar-check', label: 'Board Meetings', value: '8', trend: 'This month', color: COLORS.textSecondary },
                { icon: 'star', label: 'Expert Calls Used', value: '4/8', trend: 'Premium', color: COLORS.accent },
              ].map((stat, index) => (
                <Animated.View
                  key={index}
                  entering={FadeInDown.delay(150 + index * 50)}
                >
                  <GlassCard variant="medium" style={styles.statCard} shadow>
                    <View style={styles.statHeader}>
                      <View style={[styles.statIcon, { backgroundColor: 'rgba(212, 175, 55, 0.1)' }]}>
                        <Ionicons name={stat.icon as any} size={24} color={COLORS.accent} />
                      </View>
                      <View style={styles.statTrend}>
                        {stat.trend.includes('+') && (
                          <Ionicons name="arrow-up" size={12} color={stat.color} />
                        )}
                        <Text style={[styles.statTrendText, { color: stat.color }]}>
                          {stat.trend}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel} numberOfLines={2}>{stat.label}</Text>
                  </GlassCard>
                </Animated.View>
              ))}
            </View>
          </Animated.View>

          {/* Two Column Layout */}
          <View style={styles.twoColumnLayout}>
            {/* Left Column - Wider */}
            <View style={styles.leftColumn}>
              {/* Upcoming Board Meetings */}
              <Animated.View entering={FadeInUp.delay(300)}>
                <GlassCard variant="medium" style={styles.sectionCard} shadow>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Upcoming Board Meetings</Text>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/meetings')}>
                      <Text style={styles.seeAllText}>View All</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.meetingsList}>
                    {[
                      { title: 'Growth Hotseat: SaaS Scaling', host: 'Rajesh Mehta', time: 'Today, 4:00 PM', seats: '2/10', type: 'hotseat' },
                      { title: 'Investor Room: Series A Pitch', host: 'Priya Sharma', time: 'Tomorrow, 11:00 AM', seats: '5/10', type: 'investor' },
                      { title: 'Roundtable: International Expansion', host: 'Vikram Singh', time: 'Mar 28, 3:00 PM', seats: '8/10', type: 'roundtable' },
                    ].map((meeting, idx) => (
                      <TouchableOpacity
                        key={idx}
                        onPress={() => router.push('/(tabs)/meetings')}
                        activeOpacity={0.8}
                      >
                        <View style={styles.meetingItem}>
                          <View style={styles.meetingLeft}>
                            <View style={[
                              styles.meetingIcon,
                              meeting.type === 'hotseat' && { backgroundColor: 'rgba(255, 149, 0, 0.1)' },
                              meeting.type === 'investor' && { backgroundColor: 'rgba(0, 200, 83, 0.1)' },
                              meeting.type === 'roundtable' && { backgroundColor: 'rgba(10, 132, 255, 0.1)' },
                            ]}>
                              <Ionicons
                                name={meeting.type === 'hotseat' ? 'flame' : meeting.type === 'investor' ? 'cash' : 'people'}
                                size={20}
                                color={meeting.type === 'hotseat' ? COLORS.warning : meeting.type === 'investor' ? COLORS.success : COLORS.info}
                              />
                            </View>
                            <View style={styles.meetingInfo}>
                              <Text style={styles.meetingTitle}>{meeting.title}</Text>
                              <Text style={styles.meetingMeta}>
                                Hosted by {meeting.host} • {meeting.time}
                              </Text>
                            </View>
                          </View>
                          <View style={styles.meetingRight}>
                            <Text style={styles.meetingSeats}>{meeting.seats} seats</Text>
                            <GlassButton
                              title="Join"
                              onPress={() => {}}
                              variant="primary"
                              size="small"
                            />
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </GlassCard>
              </Animated.View>

              {/* Hot Deals */}
              <Animated.View entering={FadeInUp.delay(400)}>
                <GlassCard variant="medium" style={styles.sectionCard} shadow>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Hot Deals</Text>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/deals')}>
                      <Text style={styles.seeAllText}>Browse All</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.dealsList}>
                    {[
                      { company: 'TechVentures Pvt Ltd', type: 'Fundraising', amount: '₹5 Cr', badge: 'Ultra Verified', industry: 'SaaS' },
                      { company: 'Global Exports Co', type: 'Joint Venture', amount: '₹12 Cr', badge: 'Gold Verified', industry: 'Manufacturing' },
                      { company: 'HealthCare Solutions', type: 'Equity Sale', amount: '₹8 Cr', badge: 'Verified Business', industry: 'Healthcare' },
                    ].map((deal, idx) => (
                      <TouchableOpacity
                        key={idx}
                        onPress={() => router.push('/(tabs)/deals')}
                        activeOpacity={0.8}
                      >
                        <View style={styles.dealItem}>
                          <View style={styles.dealLeft}>
                            <View style={styles.dealAvatar}>
                              <Text style={styles.dealAvatarText}>
                                {deal.company.substring(0, 2)}
                              </Text>
                            </View>
                            <View style={styles.dealInfo}>
                              <View style={styles.dealTitleRow}>
                                <Text style={styles.dealCompany} numberOfLines={1} ellipsizeMode="tail">
                                  {deal.company}
                                </Text>
                                <View style={styles.dealBadgeContainer}>
                                  <Badge
                                    type={deal.badge === 'Ultra Verified' ? 'chairman' : deal.badge === 'Gold Verified' ? 'elite' : 'verified'}
                                    size="small"
                                  />
                                </View>
                              </View>
                              <Text style={styles.dealMeta}>{deal.type} • {deal.industry}</Text>
                            </View>
                          </View>
                          <View style={styles.dealRight}>
                            <Text style={styles.dealAmount}>{deal.amount}</Text>
                            <TouchableOpacity>
                              <Text style={styles.viewDetailsText}>View Details →</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </GlassCard>
              </Animated.View>
            </View>

            {/* Right Column - Sidebar */}
            <View style={styles.rightColumn}>
              {/* Membership Card */}
              <Animated.View entering={FadeInDown.delay(500)}>
                <GlassCard variant="heavy" style={styles.membershipCard} shadow>
                  <View style={styles.membershipHeader}>
                    <View style={[styles.membershipIcon, { backgroundColor: 'rgba(212, 175, 55, 0.1)' }]}>
                      <Ionicons name="diamond" size={24} color={COLORS.accent} />
                    </View>
                    <View>
                      <Text style={styles.membershipLabel}>Your Tier</Text>
                      <Text style={styles.membershipTier}>Chairman's Circle</Text>
                    </View>
                  </View>
                  <View style={styles.membershipDetails}>
                    <View style={styles.membershipDetailRow}>
                      <Text style={styles.membershipDetailLabel}>Membership Valid Until</Text>
                      <Text style={styles.membershipDetailValue}>Dec 2025</Text>
                    </View>
                    <View style={styles.membershipDetailRow}>
                      <Text style={styles.membershipDetailLabel}>Expert Calls Remaining</Text>
                      <Text style={styles.membershipDetailValue}>Unlimited</Text>
                    </View>
                    <View style={styles.membershipDetailRow}>
                      <Text style={styles.membershipDetailLabel}>Introductions This Month</Text>
                      <Text style={styles.membershipDetailValue}>12/Unlimited</Text>
                    </View>
                  </View>
                  <GlassButton
                    title="Manage Membership"
                    onPress={() => router.push('/(tabs)/profile')}
                    variant="outline"
                    size="medium"
                  />
                </GlassCard>
              </Animated.View>

              {/* Network Activity */}
              <Animated.View entering={FadeInDown.delay(600)}>
                <GlassCard variant="medium" style={styles.activityCard} shadow>
                  <Text style={styles.activityTitle}>Network Activity</Text>
                  <View style={styles.activityList}>
                    {[
                      { name: 'Rohit Verma', action: 'joined a deal you posted', time: '2h ago', avatar: 'RV' },
                      { name: 'Sneha Patel', action: 'requested an introduction', time: '5h ago', avatar: 'SP' },
                      { name: 'Karan Malhotra', action: 'booked a board meeting', time: '1d ago', avatar: 'KM' },
                    ].map((activity, idx) => (
                      <View key={idx} style={styles.activityItem}>
                        <View style={styles.activityAvatar}>
                          <Text style={styles.activityAvatarText}>{activity.avatar}</Text>
                        </View>
                        <View style={styles.activityContent}>
                          <Text style={styles.activityText}>
                            <Text style={styles.activityName}>{activity.name}</Text>
                            <Text style={styles.activityAction}> {activity.action}</Text>
                          </Text>
                          <Text style={styles.activityTime}>{activity.time}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                </GlassCard>
              </Animated.View>

              {/* Quick Actions */}
              <Animated.View entering={FadeInDown.delay(700)}>
                <GlassCard variant="medium" style={styles.actionsCard} shadow>
                  <Text style={styles.actionsTitle}>Quick Actions</Text>
                  <View style={styles.actionsList}>
                    <GlassButton
                      title="Post a Deal"
                      onPress={() => router.push('/deals/create')}
                      variant="primary"
                      size="medium"
                      icon="add-circle"
                    />
                    <GlassButton
                      title="Request Introduction"
                      onPress={() => {}}
                      variant="outline"
                      size="medium"
                      icon="person-add"
                    />
                    <GlassButton
                      title="Book Expert Call"
                      onPress={() => router.push('/experts')}
                      variant="outline"
                      size="medium"
                      icon="call"
                    />
                  </View>
                </GlassCard>
              </Animated.View>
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
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Math.max(SIZES.padding, 16),
    paddingBottom: SIZES.padding,
  },
  greeting: {
    fontSize: width < 375 ? SIZES.small : SIZES.body,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: width < 375 ? SIZES.h3 : SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Math.max(SIZES.padding, 16),
    marginBottom: SIZES.padding,
    gap: SIZES.margin / 2,
    justifyContent: 'space-between',
  },
  statCard: {
    width: width < 375 ? '48%' : '47%',
    minWidth: width < 375 ? 150 : 160,
    height: width < 375 ? 150 : 140,
    minHeight: width < 375 ? 150 : 140,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
    minHeight: 48,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    maxWidth: '50%',
  },
  statTrendText: {
    fontSize: SIZES.tiny,
    marginLeft: 4,
    flexShrink: 1,
  },
  statValue: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  twoColumnLayout: {
    flexDirection: width < 768 ? 'column' : 'row',
    paddingHorizontal: Math.max(SIZES.padding, 16),
    gap: SIZES.margin,
  },
  leftColumn: {
    flex: width < 768 ? 1 : 2,
    gap: SIZES.padding,
    width: width < 768 ? '100%' : 'auto',
  },
  rightColumn: {
    flex: width < 768 ? 1 : 1,
    gap: SIZES.padding,
    width: width < 768 ? '100%' : 'auto',
  },
  sectionCard: {
    marginBottom: SIZES.padding,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: SIZES.small,
    color: COLORS.accent,
    fontWeight: '600',
  },
  meetingsList: {
    gap: SIZES.margin,
  },
  meetingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.margin,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  meetingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  meetingIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  meetingInfo: {
    flex: 1,
  },
  meetingTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  meetingMeta: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  meetingRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  meetingSeats: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  dealsList: {
    gap: SIZES.margin,
  },
  dealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.margin,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    minHeight: 80,
  },
  dealLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    minWidth: 0,
  },
  dealAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  dealAvatarText: {
    fontSize: SIZES.body,
    fontWeight: '800',
    color: COLORS.primary,
  },
  dealInfo: {
    flex: 1,
    minWidth: 0,
    paddingRight: 4,
  },
  dealTitleRow: {
    flexDirection: width < 375 ? 'column' : 'row',
    alignItems: width < 375 ? 'flex-start' : 'center',
    marginBottom: 4,
    gap: width < 375 ? 4 : 8,
  },
  dealCompany: {
    fontSize: width < 375 ? SIZES.small : SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    flex: width < 375 ? 0 : 1,
    flexShrink: 1,
    minWidth: 0,
  },
  dealBadgeContainer: {
    flexShrink: 0,
    alignSelf: width < 375 ? 'flex-start' : 'center',
  },
  dealMeta: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  dealRight: {
    alignItems: 'flex-end',
    flexShrink: 0,
    marginLeft: 8,
  },
  dealAmount: {
    fontSize: SIZES.h4,
    fontWeight: '800',
    color: COLORS.accent,
    marginBottom: 4,
  },
  viewDetailsText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  membershipCard: {
    marginBottom: SIZES.padding,
  },
  membershipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  membershipIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  membershipLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  membershipTier: {
    fontSize: SIZES.h4,
    fontWeight: '800',
    color: COLORS.accent,
  },
  membershipDetails: {
    marginBottom: SIZES.margin,
    gap: 12,
  },
  membershipDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  membershipDetailLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  membershipDetailValue: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
  },
  activityCard: {
    marginBottom: SIZES.padding,
  },
  activityTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  activityList: {
    gap: SIZES.margin,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  activityAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  activityAvatarText: {
    fontSize: SIZES.tiny,
    fontWeight: '700',
    color: COLORS.text,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: SIZES.small,
    color: COLORS.text,
  },
  activityName: {
    fontWeight: '600',
  },
  activityAction: {
    color: COLORS.textSecondary,
  },
  activityTime: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  actionsCard: {
    marginBottom: SIZES.padding,
  },
  actionsTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  actionsList: {
    gap: SIZES.margin,
  },
});
