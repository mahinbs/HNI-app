import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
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
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';
import { screenWidth } from '../../utils/responsive';

const AUDIT_TABS = ['overview', 'market', 'financial', 'operations', 'growth'];

export default function AIAuditScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="AI Business Audit"
          subtitle="CXO-level insights powered by AI"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Tab Navigation */}
          <View style={styles.tabsContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {AUDIT_TABS.map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.tab,
                    activeTab === tab && styles.tabActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.tabTextActive,
                    ]}
                  >
                    {tab === 'overview' ? 'Overview' :
                     tab === 'market' ? 'Market Analysis' :
                     tab === 'financial' ? 'Financial Health' :
                     tab === 'operations' ? 'Operations' : 'Growth Strategy'}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Business Health Score */}
          <Animated.View entering={FadeInUp.delay(100)}>
            <GlassCard variant="heavy" style={styles.scoreCard} shadow>
              <View style={styles.scoreContainer}>
                <View style={styles.scoreCircle}>
                  <LinearGradient
                    colors={[COLORS.accent, COLORS.accentDark]}
                    style={styles.scoreGradient}
                  >
                    <Text style={styles.scoreValue}>82</Text>
                    <Text style={styles.scoreMax}>/ 100</Text>
                  </LinearGradient>
                </View>
                <Text style={styles.scoreLabel}>Business Health Score</Text>
                <View style={styles.scoreTrend}>
                  <Ionicons name="arrow-up" size={16} color={COLORS.success} />
                  <Text style={styles.scoreTrendText}>+5 from last month</Text>
                </View>
              </View>
            </GlassCard>
          </Animated.View>

          {/* Metrics Grid */}
          <Animated.View entering={FadeInDown.delay(200)}>
            <View style={styles.metricsGrid}>
              {[
                { label: 'Revenue Growth', value: '127%', trend: '+12%', icon: 'trending-up', color: COLORS.success },
                { label: 'Profit Margin', value: '34%', trend: '+3%', icon: 'cash', color: COLORS.success },
                { label: 'Market Position', value: '#3', trend: 'Top 5', icon: 'trophy', color: COLORS.warning },
                { label: 'Operational Efficiency', value: '78%', trend: '+8%', icon: 'settings', color: COLORS.success },
                { label: 'Team Productivity', value: '85%', trend: '+2%', icon: 'people', color: COLORS.success },
                { label: 'Customer Satisfaction', value: '4.6', trend: '+0.3', icon: 'star', color: COLORS.warning },
              ].map((metric, index) => (
                <Animated.View
                  key={index}
                  entering={FadeInDown.delay(300 + index * 50)}
                >
                  <GlassCard variant="medium" style={styles.metricCard}>
                    <View style={styles.metricHeader}>
                      <View style={[styles.metricIcon, { backgroundColor: `${metric.color}20` }]}>
                        <Ionicons name={metric.icon as any} size={20} color={metric.color} />
                      </View>
                      <View style={styles.metricTrend}>
                        <Ionicons name="arrow-up" size={12} color={metric.color} />
                        <Text style={[styles.metricTrendText, { color: metric.color }]}>
                          {metric.trend}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.metricValue}>{metric.value}</Text>
                    <Text style={styles.metricLabel} numberOfLines={2}>{metric.label}</Text>
                  </GlassCard>
                </Animated.View>
              ))}
            </View>
          </Animated.View>

          {/* AI Insights */}
          <Animated.View entering={FadeInUp.delay(400)}>
            <View style={styles.insightsRow}>
              <GlassCard variant="medium" style={styles.insightCard}>
                <View style={styles.insightHeader}>
                  <View style={[styles.insightIcon, { backgroundColor: 'rgba(10, 132, 255, 0.2)' }]}>
                    <Ionicons name="bulb" size={24} color={COLORS.info} />
                  </View>
                  <View>
                    <Text style={styles.insightTitle}>AI Growth Recommendations</Text>
                    <Text style={styles.insightSubtitle}>Based on your business data</Text>
                  </View>
                </View>
                {[
                  { title: 'Expand to Tier 2 Cities', impact: 'High', description: 'Market analysis shows 45% untapped demand in tier 2 cities with lower CAC.' },
                  { title: 'Optimize Pricing Strategy', impact: 'Medium', description: 'Price elasticity analysis suggests 12% revenue increase with tiered pricing.' },
                  { title: 'Automate Customer Support', impact: 'High', description: 'AI chatbot can handle 60% of queries, reducing support costs by ₹8L/month.' },
                ].map((rec, idx) => (
                  <View key={idx} style={styles.recommendation}>
                    <View style={styles.recommendationHeader}>
                      <Text style={styles.recommendationTitle}>{rec.title}</Text>
                      <View style={[
                        styles.impactBadge,
                        { backgroundColor: rec.impact === 'High' ? 'rgba(0, 200, 83, 0.2)' : 'rgba(255, 184, 0, 0.2)' }
                      ]}>
                        <Text style={[
                          styles.impactText,
                          { color: rec.impact === 'High' ? COLORS.success : COLORS.warning }
                        ]}>
                          {rec.impact} Impact
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.recommendationDesc}>{rec.description}</Text>
                  </View>
                ))}
              </GlassCard>

              <GlassCard variant="medium" style={styles.insightCard}>
                <View style={styles.insightHeader}>
                  <View style={[styles.insightIcon, { backgroundColor: 'rgba(255, 59, 48, 0.2)' }]}>
                    <Ionicons name="alert-circle" size={24} color={COLORS.error} />
                  </View>
                  <View>
                    <Text style={styles.insightTitle}>Risk Alerts</Text>
                    <Text style={styles.insightSubtitle}>Areas requiring attention</Text>
                  </View>
                </View>
                {[
                  { title: 'Cash Runway: 8 Months', severity: 'High', description: 'Current burn rate suggests fundraising needed by Q3 2025.' },
                  { title: 'Customer Churn Increasing', severity: 'Medium', description: 'Churn rate up 3% this quarter. Focus on retention strategies.' },
                  { title: 'Competitor Launched Similar Product', severity: 'Medium', description: 'New competitor entered market with aggressive pricing.' },
                ].map((alert, idx) => (
                  <View key={idx} style={styles.recommendation}>
                    <View style={styles.recommendationHeader}>
                      <Text style={styles.recommendationTitle}>{alert.title}</Text>
                      <View style={[
                        styles.impactBadge,
                        { backgroundColor: alert.severity === 'High' ? 'rgba(255, 59, 48, 0.2)' : 'rgba(255, 149, 0, 0.2)' }
                      ]}>
                        <Text style={[
                          styles.impactText,
                          { color: alert.severity === 'High' ? COLORS.error : COLORS.warning }
                        ]}>
                          {alert.severity}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.recommendationDesc}>{alert.description}</Text>
                  </View>
                ))}
              </GlassCard>
            </View>
          </Animated.View>

          {/* Competitor Analysis */}
          <Animated.View entering={FadeInUp.delay(500)}>
            <GlassCard variant="medium" style={styles.competitorCard}>
              <Text style={styles.sectionTitle}>Competitive Landscape</Text>
              <View style={styles.competitorGrid}>
                {[
                  { name: 'Your Company', revenue: '₹45 Cr', growth: '127%', market: '18%', position: 'You' },
                  { name: 'Competitor A', revenue: '₹120 Cr', growth: '85%', market: '42%', position: '#1' },
                  { name: 'Competitor B', revenue: '₹65 Cr', growth: '92%', market: '24%', position: '#2' },
                  { name: 'Competitor C', revenue: '₹38 Cr', growth: '78%', market: '16%', position: '#4' },
                ].map((comp, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.competitorItem,
                      comp.position === 'You' && styles.competitorItemHighlight,
                    ]}
                  >
                    <View style={[
                      styles.competitorPosition,
                      comp.position === 'You' && styles.competitorPositionHighlight,
                    ]}>
                      <Text style={[
                        styles.competitorPositionText,
                        comp.position === 'You' && styles.competitorPositionTextHighlight,
                      ]}>
                        {comp.position}
                      </Text>
                    </View>
                    <Text style={styles.competitorName}>{comp.name}</Text>
                    <View style={styles.competitorStats}>
                      <View style={styles.competitorStatRow}>
                        <Text style={styles.competitorStatLabel}>Revenue</Text>
                        <Text style={styles.competitorStatValue}>{comp.revenue}</Text>
                      </View>
                      <View style={styles.competitorStatRow}>
                        <Text style={styles.competitorStatLabel}>Growth</Text>
                        <Text style={[styles.competitorStatValue, { color: COLORS.success }]}>
                          {comp.growth}
                        </Text>
                      </View>
                      <View style={styles.competitorStatRow}>
                        <Text style={styles.competitorStatLabel}>Market Share</Text>
                        <Text style={styles.competitorStatValue}>{comp.market}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </GlassCard>
          </Animated.View>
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
  tabsContainer: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.margin,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 8,
    minWidth: 80,
  },
  tabActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  tabText: {
    fontSize: screenWidth < 400 ? SIZES.tiny : SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  scoreCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    alignItems: 'center',
    paddingVertical: SIZES.padding * 1.5,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 140,
    height: 140,
    minWidth: 120,
    minHeight: 120,
    borderRadius: 70,
    overflow: 'hidden',
    marginBottom: SIZES.margin,
  },
  scoreGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: COLORS.accent,
    borderRadius: 80,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.primary,
  },
  scoreMax: {
    fontSize: SIZES.h4,
    color: COLORS.primary,
    opacity: 0.7,
  },
  scoreLabel: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  scoreTrend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreTrendText: {
    fontSize: SIZES.small,
    color: COLORS.success,
    marginLeft: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    gap: SIZES.margin,
  },
  metricCard: {
    width: screenWidth < 400 ? '100%' : screenWidth < 600 ? '47%' : '31%',
    maxWidth: 400,
    height: screenWidth < 400 ? 150 : 140,
    minHeight: screenWidth < 400 ? 150 : 140,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.margin,
    minHeight: 40,
  },
  metricIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    maxWidth: '45%',
  },
  metricTrendText: {
    fontSize: SIZES.tiny,
    marginLeft: 4,
    flexShrink: 1,
  },
  metricValue: {
    fontSize: screenWidth < 400 ? SIZES.h4 : SIZES.h3,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  insightsRow: {
    flexDirection: 'column',
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    gap: SIZES.margin,
  },
  insightCard: {
    width: '100%',
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  insightTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  insightSubtitle: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  recommendation: {
    padding: SIZES.margin,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: SIZES.margin,
  },
  recommendationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },
  impactBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  impactText: {
    fontSize: 10,
    fontWeight: '700',
  },
  recommendationDesc: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  competitorCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  competitorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
  },
  competitorItem: {
    width: screenWidth < 400 ? '100%' : '47%',
    maxWidth: 400,
    padding: SIZES.margin,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
  },
  competitorItemHighlight: {
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  competitorPosition: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  competitorPositionHighlight: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  competitorPositionText: {
    fontSize: SIZES.h4,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  competitorPositionTextHighlight: {
    color: COLORS.accent,
  },
  competitorName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
    textAlign: 'center',
  },
  competitorStats: {
    width: '100%',
    gap: 8,
  },
  competitorStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  competitorStatLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  competitorStatValue: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.text,
  },
});

