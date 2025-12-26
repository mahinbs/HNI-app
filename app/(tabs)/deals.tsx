import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { DealCard } from '../../components/DealCard';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';
import { isSmallScreen, screenWidth } from '../../utils/responsive';
import Animated, { FadeInDown } from 'react-native-reanimated';

const MOCK_DEALS = [
  {
    id: '1',
    title: '₹2Cr Seed Round - EdTech Platform',
    type: 'Fundraising',
    description:
      'Seeking seed funding for AI-powered education platform. 50K+ active users, ₹80L ARR.',
    valueRange: '₹1.5-2 Cr',
    posterName: 'Amit Sharma',
    posterTier: 'elite' as const,
    postedDate: '2 days ago',
    industry: 'Education Technology',
  },
  {
    id: '2',
    title: 'Joint Venture - UAE Market Entry',
    type: 'Partnership',
    description:
      'Looking for JV partner with UAE presence for luxury goods distribution.',
    valueRange: '₹5-10 Cr',
    posterName: 'Priya Mehta',
    posterTier: 'chairman' as const,
    postedDate: '1 week ago',
    industry: 'Retail',
  },
  {
    id: '3',
    title: 'Franchise Expansion - Pan India',
    type: 'Franchise',
    description:
      'Expanding QSR brand across tier 2/3 cities. Proven model, 25+ outlets.',
    valueRange: '₹50L per outlet',
    posterName: 'Vikram Singh',
    posterTier: 'verified' as const,
    postedDate: '3 days ago',
    industry: 'Food & Beverage',
  },
  {
    id: '4',
    title: 'Bulk Procurement - Medical Equipment',
    type: 'Procurement',
    description:
      'Hospital chain seeking reliable supplier for diagnostic equipment.',
    valueRange: '₹10+ Cr',
    posterName: 'Dr. Rajesh Kumar',
    posterTier: 'elite' as const,
    postedDate: '5 days ago',
    industry: 'Healthcare',
  },
];

const FILTER_TYPES = ['All', 'Fundraising', 'Partnership', 'Franchise', 'Procurement', 'Trade'];

export default function DealsScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDeals = MOCK_DEALS.filter((deal) => {
    const matchesFilter = selectedFilter === 'All' || deal.type === selectedFilter;
    const matchesSearch =
      deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Deal Room"
          subtitle="Exclusive opportunities"
          rightIcon="add-circle"
          onRightPress={() => router.push('/deals/create')}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}
        >
          {/* Search and Filters */}
          <Animated.View entering={FadeInDown.delay(100)} style={styles.searchSection}>
            <GlassCard variant="medium" style={styles.searchCard} animated>
              <View style={styles.searchContainer}>
                <Ionicons name="search" size={isSmallScreen ? 18 : 20} color={COLORS.textMuted} />
                <TextInput
                  style={[styles.searchInput, isSmallScreen && styles.searchInputSmall]}
                  placeholder="Search deals..."
                  placeholderTextColor={COLORS.textMuted}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={isSmallScreen ? 18 : 20} color={COLORS.textMuted} />
                  </TouchableOpacity>
                )}
              </View>
            </GlassCard>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersContainer}
            >
              {FILTER_TYPES.map((filter) => (
                <FilterChip
                  key={filter}
                  label={filter}
                  selected={selectedFilter === filter}
                  onPress={() => setSelectedFilter(filter)}
                />
              ))}
            </ScrollView>
          </Animated.View>

          {/* Stats */}
          <GlassCard variant="light" style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{filteredDeals.length}</Text>
                <Text style={styles.statLabel}>Active Deals</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>24</Text>
                <Text style={styles.statLabel}>This Week</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>₹150Cr+</Text>
                <Text style={styles.statLabel}>Deal Value</Text>
              </View>
            </View>
          </GlassCard>

          {/* Deals List */}
          <View style={styles.dealsSection}>
            {filteredDeals.length > 0 ? (
              filteredDeals.map((deal) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  onPress={() => router.push(`/deals/${deal.id}`)}
                />
              ))
            ) : (
              <GlassCard variant="medium" style={styles.emptyState}>
                <Ionicons name="briefcase-outline" size={48} color={COLORS.textMuted} />
                <Text style={styles.emptyTitle}>No Deals Found</Text>
                <Text style={styles.emptyText}>
                  Try adjusting your filters or check back later for new opportunities
                </Text>
              </GlassCard>
            )}
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const FilterChip: React.FC<{ label: string; selected: boolean; onPress: () => void }> = ({
  label,
  selected,
  onPress,
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <View
      style={[
        styles.filterChip,
        selected && styles.filterChipSelected,
      ]}
    >
      <Text style={[styles.filterText, selected && styles.filterTextSelected]}>{label}</Text>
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
  searchSection: {
    backgroundColor: COLORS.background,
    paddingTop: SIZES.margin,
  },
  searchCard: {
    marginHorizontal: Math.max(SIZES.padding, 16),
    marginBottom: SIZES.margin,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    marginLeft: 12,
    fontWeight: '500',
  },
  searchInputSmall: {
    fontSize: SIZES.small,
  },
  filtersContainer: {
    paddingHorizontal: Math.max(SIZES.padding, 16),
    paddingBottom: SIZES.margin,
    gap: SIZES.margin / 2,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 8,
  },
  filterChipSelected: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderColor: COLORS.accent,
  },
  filterText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  filterTextSelected: {
    color: COLORS.accent,
  },
  statsCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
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
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dealsSection: {
    paddingHorizontal: Math.max(SIZES.padding, 16),
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SIZES.padding * 2,
  },
  emptyTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SIZES.margin,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});

