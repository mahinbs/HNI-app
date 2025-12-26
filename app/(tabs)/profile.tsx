import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../../constants/theme';
import { GlassCard } from '../../components/GlassCard';
import { Badge } from '../../components/Badge';
import { Header } from '../../components/Header';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProfileScreen() {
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
          <Header
            title="Profile"
            rightIcon="settings"
            onRightPress={() => router.push('/settings')}
          />

          {/* Profile Header */}
          <GlassCard variant="heavy" style={styles.profileCard} shadow>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>RK</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.name}>Rajesh Kumar</Text>
                <Text style={styles.title}>Founder & CEO</Text>
                <Text style={styles.company}>TechVentures Pvt Ltd</Text>
                <Badge type="elite" size="small" style={{ marginTop: 8 }} />
              </View>
            </View>

            <View style={styles.profileStats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>₹25 Cr</Text>
                <Text style={styles.statLabel}>Annual Revenue</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>8 Yrs</Text>
                <Text style={styles.statLabel}>In Business</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>Tech</Text>
                <Text style={styles.statLabel}>Industry</Text>
              </View>
            </View>
          </GlassCard>

          {/* Membership Info */}
          <GlassCard variant="medium" style={styles.membershipCard}>
            <View style={styles.membershipHeader}>
              <View>
                <Text style={styles.membershipTitle}>Royal Membership</Text>
                <Text style={styles.membershipExpiry}>Valid until Dec 31, 2026</Text>
              </View>
              <View style={styles.renewButton}>
                <Text style={styles.renewText}>Renew</Text>
              </View>
            </View>
            <View style={styles.benefitsGrid}>
              <BenefitItem icon="briefcase" label="Unlimited Deals" />
              <BenefitItem icon="people" label="All Meetings" />
              <BenefitItem icon="call" label="8 Expert Calls" />
              <BenefitItem icon="restaurant" label="Annual Dinner" />
            </View>
          </GlassCard>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <ActionCard
              icon="analytics"
              title="AI Business Audit"
              subtitle="Get personalized insights"
              onPress={() => router.push('/ai-audit')}
              color={COLORS.tierVerified}
            />
            <ActionCard
              icon="call"
              title="Expert Access"
              subtitle="Connect with advisors"
              onPress={() => router.push('/experts')}
              color={COLORS.tierElite}
            />
            <ActionCard
              icon="people"
              title="My Network"
              subtitle="24 connections"
              onPress={() => router.push('/network')}
              color={COLORS.tierChairman}
            />
            <ActionCard
              icon="document-text"
              title="My Documents"
              subtitle="Verification & files"
              onPress={() => router.push('/documents')}
              color={COLORS.info}
            />
          </View>

          {/* Settings & Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings & Support</Text>
            <SettingsItem
              icon="person-outline"
              title="Edit Profile"
              onPress={() => router.push('/edit-profile')}
            />
            <SettingsItem
              icon="lock-closed-outline"
              title="Privacy & Security"
              onPress={() => {}}
            />
            <SettingsItem
              icon="notifications-outline"
              title="Notifications"
              onPress={() => {}}
            />
            <SettingsItem icon="help-circle-outline" title="Help & Support" onPress={() => {}} />
            <SettingsItem icon="document-text-outline" title="Terms & Policies" onPress={() => {}} />
            <SettingsItem
              icon="log-out-outline"
              title="Logout"
              onPress={() => {}}
              danger
            />
          </View>

          {/* App Version */}
          <Text style={styles.version}>EliteSphere v1.0.0</Text>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const BenefitItem: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}> = ({ icon, label }) => (
  <View style={styles.benefitItem}>
    <Ionicons name={icon} size={20} color={COLORS.accent} />
    <Text style={styles.benefitText}>{label}</Text>
  </View>
);

const ActionCard: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  onPress: () => void;
  color: string;
}> = ({ icon, title, subtitle, onPress, color }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <GlassCard variant="light" style={styles.actionCard}>
      <View style={[styles.actionIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.actionInfo}>
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.actionSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
    </GlassCard>
  </TouchableOpacity>
);

const SettingsItem: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  danger?: boolean;
}> = ({ icon, title, onPress, danger }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <View style={styles.settingsItem}>
      <Ionicons
        name={icon}
        size={22}
        color={danger ? COLORS.error : COLORS.textSecondary}
      />
      <Text style={[styles.settingsText, danger && { color: COLORS.error }]}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
    </View>
  </TouchableOpacity>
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
  profileCard: {
    margin: SIZES.padding,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderWidth: 2,
    borderColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  avatarText: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.accent,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  title: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  company: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.h4,
    fontWeight: '800',
    color: COLORS.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  membershipCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  membershipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  membershipTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  membershipExpiry: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  renewButton: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  renewText: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
  },
  benefitItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: SIZES.margin,
    borderRadius: SIZES.radius,
  },
  benefitText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 8,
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
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.margin,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.margin,
    paddingHorizontal: SIZES.padding,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    marginHorizontal: SIZES.padding,
    marginBottom: 2,
  },
  settingsText: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    marginLeft: SIZES.margin,
  },
  version: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SIZES.padding,
  },
});

