import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';
import { GlassButton } from '../components/GlassButton';
import { GlassInput } from '../components/GlassInput';
import { GlassCard } from '../components/GlassCard';
import { Header } from '../components/Header';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function AIAuditScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState({
    revenue: '',
    expenses: '',
    employeeCount: '',
    growthRate: '',
    marketSize: '',
    customerAcquisitionCost: '',
  });

  const handleAnalyze = async () => {
    setLoading(true);
    // Simulate AI analysis
    setTimeout(() => {
      setLoading(false);
      setShowResults(true);
    }, 3000);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Mock AI Results
  const auditResults = {
    healthScore: 78,
    insights: [
      {
        icon: 'trending-up',
        title: 'Revenue Optimization',
        description:
          'Your revenue growth is strong at 15% MoM. Consider expanding to tier-2 cities for 25% additional growth potential.',
        priority: 'high',
      },
      {
        icon: 'cut',
        title: 'Cost Reduction',
        description:
          'Operating expenses are 8% above industry average. Focus on automation in customer support to save ₹15L annually.',
        priority: 'medium',
      },
      {
        icon: 'people',
        title: 'Team Structure',
        description:
          'Current team size is optimal. Add 3 senior sales executives to scale operations effectively.',
        priority: 'high',
      },
      {
        icon: 'globe',
        title: 'Market Expansion',
        description:
          'UAE and Singapore markets show 67% compatibility with your product. Consider Q2 2026 expansion.',
        priority: 'low',
      },
    ],
    competitors: [
      { name: 'Competitor A', strength: 'Strong brand', weakness: 'High pricing' },
      { name: 'Competitor B', strength: 'Wide reach', weakness: 'Poor customer service' },
    ],
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Header
              title="AI Business Audit"
              subtitle="Powered by advanced analytics"
              showBack
              onBackPress={() => router.back()}
            />

            {!showResults ? (
              <>
                {/* Info Card */}
                <GlassCard variant="heavy" style={styles.infoCard} shadow>
                  <View style={styles.infoHeader}>
                    <Ionicons name="sparkles" size={32} color={COLORS.accent} />
                    <Text style={styles.infoTitle}>Get AI-Powered Insights</Text>
                  </View>
                  <Text style={styles.infoDescription}>
                    Our AI analyzes your business metrics and provides personalized
                    recommendations for growth, cost optimization, and market expansion.
                  </Text>
                  <View style={styles.featuresGrid}>
                    <FeatureItem icon="analytics" text="Financial Health Score" />
                    <FeatureItem icon="trending-up" text="Revenue Optimization" />
                    <FeatureItem icon="people" text="Team Structure" />
                    <FeatureItem icon="globe" text="Market Analysis" />
                  </View>
                </GlassCard>

                {/* Input Form */}
                <GlassCard variant="medium" style={styles.formCard}>
                  <Text style={styles.formTitle}>Business Metrics</Text>
                  <Text style={styles.formSubtitle}>
                    All data is encrypted and confidential
                  </Text>

                  <GlassInput
                    label="Annual Revenue (INR)"
                    placeholder="E.g., 25 Crore"
                    value={formData.revenue}
                    onChangeText={(text) => updateField('revenue', text)}
                    icon="cash"
                  />

                  <GlassInput
                    label="Annual Expenses (INR)"
                    placeholder="E.g., 18 Crore"
                    value={formData.expenses}
                    onChangeText={(text) => updateField('expenses', text)}
                    icon="receipt"
                  />

                  <GlassInput
                    label="Employee Count"
                    placeholder="E.g., 50"
                    value={formData.employeeCount}
                    onChangeText={(text) => updateField('employeeCount', text)}
                    keyboardType="numeric"
                    icon="people"
                  />

                  <GlassInput
                    label="Monthly Growth Rate (%)"
                    placeholder="E.g., 15"
                    value={formData.growthRate}
                    onChangeText={(text) => updateField('growthRate', text)}
                    keyboardType="numeric"
                    icon="trending-up"
                  />

                  <GlassInput
                    label="Target Market Size (INR)"
                    placeholder="E.g., 500 Crore"
                    value={formData.marketSize}
                    onChangeText={(text) => updateField('marketSize', text)}
                    icon="globe"
                  />

                  <GlassInput
                    label="Customer Acquisition Cost"
                    placeholder="E.g., ₹5000"
                    value={formData.customerAcquisitionCost}
                    onChangeText={(text) => updateField('customerAcquisitionCost', text)}
                    icon="person-add"
                  />

                  <GlassButton
                    title="Analyze My Business"
                    onPress={handleAnalyze}
                    variant="primary"
                    size="large"
                    loading={loading}
                    icon="sparkles"
                  />
                </GlassCard>

                {/* Privacy Notice */}
                <GlassCard variant="light" style={styles.privacyCard}>
                  <Ionicons name="shield-checkmark" size={20} color={COLORS.accent} />
                  <Text style={styles.privacyText}>
                    Your data is encrypted end-to-end and never shared. Analysis happens
                    securely in real-time.
                  </Text>
                </GlassCard>
              </>
            ) : (
              <>
                {/* Health Score */}
                <GlassCard variant="heavy" style={styles.scoreCard} shadow>
                  <Text style={styles.scoreLabel}>Financial Health Score</Text>
                  <View style={styles.scoreCircle}>
                    <Text style={styles.scoreValue}>{auditResults.healthScore}</Text>
                    <Text style={styles.scoreMax}>/100</Text>
                  </View>
                  <Text style={styles.scoreStatus}>Strong Performance</Text>
                  <Text style={styles.scoreDescription}>
                    Your business shows healthy fundamentals with room for optimization
                  </Text>
                </GlassCard>

                {/* Insights */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Key Insights & Recommendations</Text>
                  {auditResults.insights.map((insight, index) => (
                    <InsightCard key={index} insight={insight} />
                  ))}
                </View>

                {/* Competitor Analysis */}
                <GlassCard variant="medium" style={styles.competitorCard}>
                  <Text style={styles.sectionTitle}>Competitor Analysis</Text>
                  {auditResults.competitors.map((competitor, index) => (
                    <View key={index} style={styles.competitorItem}>
                      <Text style={styles.competitorName}>{competitor.name}</Text>
                      <View style={styles.competitorDetails}>
                        <View style={styles.competitorDetailItem}>
                          <Ionicons
                            name="checkmark-circle"
                            size={16}
                            color={COLORS.success}
                          />
                          <Text style={styles.competitorDetailText}>
                            {competitor.strength}
                          </Text>
                        </View>
                        <View style={styles.competitorDetailItem}>
                          <Ionicons
                            name="close-circle"
                            size={16}
                            color={COLORS.error}
                          />
                          <Text style={styles.competitorDetailText}>
                            {competitor.weakness}
                          </Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </GlassCard>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <GlassButton
                    title="Download Full Report"
                    onPress={() => {}}
                    variant="primary"
                    size="large"
                    icon="download"
                  />
                  <View style={{ height: SIZES.margin }} />
                  <GlassButton
                    title="Schedule Expert Call"
                    onPress={() => router.push('/experts')}
                    variant="outline"
                    size="large"
                    icon="call"
                  />
                </View>
              </>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const FeatureItem: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}> = ({ icon, text }) => (
  <View style={styles.featureItem}>
    <Ionicons name={icon} size={16} color={COLORS.accent} />
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const InsightCard: React.FC<{
  insight: {
    icon: string;
    title: string;
    description: string;
    priority: string;
  };
}> = ({ insight }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return COLORS.error;
      case 'medium':
        return COLORS.warning;
      default:
        return COLORS.info;
    }
  };

  return (
    <GlassCard variant="medium" style={styles.insightCard}>
      <View style={styles.insightHeader}>
        <View style={styles.insightIconContainer}>
          <Ionicons
            name={insight.icon as keyof typeof Ionicons.glyphMap}
            size={24}
            color={COLORS.accent}
          />
        </View>
        <View style={styles.insightTitleContainer}>
          <Text style={styles.insightTitle}>{insight.title}</Text>
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: `${getPriorityColor(insight.priority)}20` },
            ]}
          >
            <Text
              style={[
                styles.priorityText,
                { color: getPriorityColor(insight.priority) },
              ]}
            >
              {insight.priority.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
      <Text style={styles.insightDescription}>{insight.description}</Text>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.padding * 2,
  },
  infoCard: {
    margin: SIZES.padding,
  },
  infoHeader: {
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  infoTitle: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: SIZES.margin,
    textAlign: 'center',
  },
  infoDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.padding,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
  },
  featureItem: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: SIZES.margin,
    borderRadius: SIZES.radius,
  },
  featureText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  formCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  formTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding,
  },
  privacyCard: {
    marginHorizontal: SIZES.padding,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  privacyText: {
    flex: 1,
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginLeft: SIZES.margin,
  },
  scoreCard: {
    margin: SIZES.padding,
    alignItems: 'center',
    paddingVertical: SIZES.padding * 1.5,
  },
  scoreLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SIZES.margin,
  },
  scoreCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 8,
    borderColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    marginBottom: SIZES.padding,
  },
  scoreValue: {
    fontSize: 56,
    fontWeight: '800',
    color: COLORS.accent,
  },
  scoreMax: {
    fontSize: SIZES.h4,
    color: COLORS.textSecondary,
  },
  scoreStatus: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.success,
    marginBottom: 8,
  },
  scoreDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: SIZES.padding,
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
  insightCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.margin,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  insightIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  insightTitleContainer: {
    flex: 1,
  },
  insightTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  insightDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  competitorCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  competitorItem: {
    marginBottom: SIZES.margin,
    paddingBottom: SIZES.margin,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  competitorName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  competitorDetails: {
    gap: 6,
  },
  competitorDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  competitorDetailText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  actionButtons: {
    paddingHorizontal: SIZES.padding,
  },
});

