import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { COLORS, SIZES } from '../../constants/theme';

const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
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
          {/* Logo & Title Section */}
          <View style={styles.headerSection}>
            <View style={styles.logoContainer}>
              <Ionicons name="shield-checkmark" size={80} color={COLORS.accent} />
            </View>
            <Text style={styles.appName}>EliteSphere</Text>
            <Text style={styles.tagline}>Where Success Meets Opportunity</Text>
          </View>

          {/* Value Proposition Cards */}
          <View style={styles.cardsSection}>
            <GlassCard variant="medium" style={styles.featureCard}>
              <Ionicons name="lock-closed" size={32} color={COLORS.accent} />
              <Text style={styles.featureTitle}>Invite Only</Text>
              <Text style={styles.featureDescription}>
                Join an exclusive network of verified high-revenue founders and HNIs
              </Text>
            </GlassCard>

            <GlassCard variant="medium" style={styles.featureCard}>
              <Ionicons name="trending-up" size={32} color={COLORS.accent} />
              <Text style={styles.featureTitle}>Deal Making</Text>
              <Text style={styles.featureDescription}>
                Access capital, partnerships, and cross-border opportunities
              </Text>
            </GlassCard>

            <GlassCard variant="medium" style={styles.featureCard}>
              <Ionicons name="people" size={32} color={COLORS.accent} />
              <Text style={styles.featureTitle}>Board-Level Access</Text>
              <Text style={styles.featureDescription}>
                Connect with proven operators and decision makers only
              </Text>
            </GlassCard>
          </View>

          {/* Stats Section */}
          <GlassCard variant="heavy" style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>₹100Cr+</Text>
                <Text style={styles.statLabel}>Min. Revenue Tier</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>50+</Text>
                <Text style={styles.statLabel}>Elite Members</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>100%</Text>
                <Text style={styles.statLabel}>Verified</Text>
              </View>
            </View>
          </GlassCard>

          {/* CTA Buttons */}
          <View style={styles.ctaSection}>
            <GlassButton
              title="Sign In"
              onPress={() => router.push('/auth/login')}
              variant="primary"
              size="large"
              icon="log-in"
            />
            <View style={{ height: SIZES.margin }} />
            <GlassButton
              title="Request Invitation"
              onPress={() => router.push('/auth/register')}
              variant="outline"
              size="large"
              icon="mail"
            />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Entry itself is the reward. Not everyone gets in.
            </Text>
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
    paddingVertical: SIZES.padding * 2,
    paddingHorizontal: SIZES.padding,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: SIZES.padding * 2,
    marginTop: SIZES.padding,
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 60,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginBottom: SIZES.padding,
  },
  appName: {
    fontSize: SIZES.h1 + 8,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 1,
    marginBottom: 8,
  },
  tagline: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  cardsSection: {
    marginBottom: SIZES.padding * 2,
  },
  featureCard: {
    alignItems: 'center',
    marginBottom: SIZES.margin,
    paddingVertical: SIZES.padding * 1.5,
  },
  featureTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SIZES.margin,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  statsCard: {
    marginBottom: SIZES.padding * 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  ctaSection: {
    marginBottom: SIZES.padding * 2,
  },
  footer: {
    alignItems: 'center',
    paddingTop: SIZES.padding,
  },
  footerText: {
    fontSize: SIZES.small,
    color: COLORS.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
  },
});

