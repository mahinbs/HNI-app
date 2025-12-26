import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/Badge';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';

export default function DealDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isSaved, setIsSaved] = useState(false);

  // Mock deal data
  const deal = {
    id: id as string,
    title: '₹2Cr Seed Round - EdTech Platform',
    type: 'Fundraising',
    description:
      'We are seeking seed funding for our AI-powered education platform that is revolutionizing how students learn. Our platform uses adaptive learning algorithms to personalize content for each student.\n\nWe have demonstrated strong market fit with 50,000+ active users and ₹80L in annual recurring revenue. We are looking to scale our operations, expand our team, and enhance our product offerings.',
    valueRange: '₹1.5-2 Cr',
    posterName: 'Amit Sharma',
    posterTier: 'elite' as const,
    postedDate: '2 days ago',
    industry: 'Education Technology',
    location: 'Bangalore, India',
    requirements:
      'Looking for strategic investors with experience in EdTech. Preferred investors who can provide mentorship and industry connections in addition to capital.',
    metrics: [
      { label: 'Annual Revenue', value: '₹80L' },
      { label: 'Active Users', value: '50K+' },
      { label: 'Growth Rate', value: '15% MoM' },
      { label: 'Team Size', value: '25' },
    ],
    documents: [
      { name: 'Pitch Deck', size: '4.2 MB', type: 'PDF' },
      { name: 'Financial Projections', size: '1.8 MB', type: 'Excel' },
      { name: 'Business Plan', size: '2.5 MB', type: 'PDF' },
    ],
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Deal Details"
          showBack
          onBackPress={() => router.back()}
          rightIcon={isSaved ? 'bookmark' : 'bookmark-outline'}
          onRightPress={() => setIsSaved(!isSaved)}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Deal Header */}
          <GlassCard variant="heavy" style={styles.headerCard} shadow>
            <View style={styles.typeTag}>
              <Ionicons name="briefcase" size={16} color={COLORS.accent} />
              <Text style={styles.typeText}>{deal.type}</Text>
            </View>
            <Text style={styles.title}>{deal.title}</Text>
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Ionicons name="cash-outline" size={18} color={COLORS.accent} />
                <Text style={styles.metaValue}>{deal.valueRange}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={18} color={COLORS.textSecondary} />
                <Text style={styles.metaText}>{deal.location}</Text>
              </View>
            </View>
          </GlassCard>

          {/* Poster Info */}
          <GlassCard variant="medium" style={styles.posterCard}>
            <View style={styles.posterHeader}>
              <View style={styles.posterAvatar}>
                <Ionicons name="person" size={32} color={COLORS.accent} />
              </View>
              <View style={styles.posterInfo}>
                <Text style={styles.posterName}>{deal.posterName}</Text>
                <Text style={styles.posterIndustry}>{deal.industry}</Text>
                <Badge type={deal.posterTier} size="small" style={{ marginTop: 4 }} />
              </View>
            </View>
            <TouchableOpacity style={styles.viewProfileButton}>
              <Text style={styles.viewProfileText}>View Profile</Text>
              <Ionicons name="arrow-forward" size={16} color={COLORS.accent} />
            </TouchableOpacity>
          </GlassCard>

          {/* Description */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{deal.description}</Text>
          </GlassCard>

          {/* Key Metrics */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>Key Metrics</Text>
            <View style={styles.metricsGrid}>
              {deal.metrics.map((metric, index) => (
                <View key={index} style={styles.metricCard}>
                  <Text style={styles.metricValue}>{metric.value}</Text>
                  <Text style={styles.metricLabel}>{metric.label}</Text>
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Requirements */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>Requirements</Text>
            <Text style={styles.description}>{deal.requirements}</Text>
          </GlassCard>

          {/* Documents */}
          <GlassCard variant="medium" style={styles.section}>
            <Text style={styles.sectionTitle}>Documents</Text>
            {deal.documents.map((doc, index) => (
              <TouchableOpacity key={index} style={styles.documentItem}>
                <View style={styles.documentLeft}>
                  <Ionicons name="document-text" size={24} color={COLORS.accent} />
                  <View style={styles.documentInfo}>
                    <Text style={styles.documentName}>{doc.name}</Text>
                    <Text style={styles.documentSize}>
                      {doc.type} • {doc.size}
                    </Text>
                  </View>
                </View>
                <Ionicons name="download-outline" size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            ))}
          </GlassCard>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <GlassButton
              title="Express Interest"
              onPress={() => {}}
              variant="primary"
              size="large"
              icon="checkmark-circle"
            />
            <View style={{ height: SIZES.margin }} />
            <GlassButton
              title="Request Introduction"
              onPress={() => {}}
              variant="outline"
              size="large"
              icon="people"
            />
          </View>

          {/* Info */}
          <GlassCard variant="light" style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color={COLORS.info} />
            <Text style={styles.infoText}>
              All inquiries are confidential. The poster will be notified and can choose to
              connect with you.
            </Text>
          </GlassCard>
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
    marginBottom: SIZES.margin,
    lineHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    gap: SIZES.padding,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaValue: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.accent,
  },
  metaText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  posterCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  posterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  posterAvatar: {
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
  posterInfo: {
    flex: 1,
  },
  posterName: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  posterIndustry: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  viewProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: SIZES.padding,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderRadius: SIZES.radius,
  },
  viewProfileText: {
    fontSize: SIZES.small,
    color: COLORS.accent,
    fontWeight: '700',
    marginRight: 8,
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
  },
  metricCard: {
    width: '47%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: SIZES.radius,
    padding: SIZES.margin,
  },
  metricValue: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.accent,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.margin,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  documentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  documentInfo: {
    marginLeft: SIZES.margin,
    flex: 1,
  },
  documentName: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  documentSize: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
  },
  actionButtons: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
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

