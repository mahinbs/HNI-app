import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';
import { GlassCard } from '../components/GlassCard';
import { Header } from '../components/Header';
import { EXPERT_CATEGORIES } from '../constants/data';
import Ionicons from '@expo/vector-icons/Ionicons';

const MOCK_EXPERTS = [
  {
    id: '1',
    name: 'CA Suresh Patel',
    category: 'Chartered Accountants',
    expertise: 'Tax Planning & Compliance',
    experience: '18 years',
    rating: 4.9,
    consultations: 450,
    available: true,
  },
  {
    id: '2',
    name: 'Adv. Meera Shah',
    category: 'Legal Advisors',
    expertise: 'Corporate Law & M&A',
    experience: '12 years',
    rating: 4.8,
    consultations: 320,
    available: true,
  },
  {
    id: '3',
    name: 'Rohit Malhotra',
    category: 'VCs & Angels',
    expertise: 'Early Stage Funding',
    experience: '15 years',
    rating: 5.0,
    consultations: 180,
    available: false,
  },
  {
    id: '4',
    name: 'Priya Desai',
    category: 'International Trade',
    expertise: 'Export-Import & Compliance',
    experience: '10 years',
    rating: 4.7,
    consultations: 280,
    available: true,
  },
  {
    id: '5',
    name: 'Vikram Joshi',
    category: 'Branding Experts',
    expertise: 'Brand Strategy & Marketing',
    experience: '14 years',
    rating: 4.9,
    consultations: 390,
    available: true,
  },
];

export default function ExpertsScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredExperts = MOCK_EXPERTS.filter(
    (expert) =>
      selectedCategory === 'All' ||
      expert.category === EXPERT_CATEGORIES.find((c) => c.id === selectedCategory)?.name
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Expert Access"
          subtitle="Connect with advisors"
          showBack
          onBackPress={() => router.back()}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}
        >
          {/* Categories */}
          <View style={styles.categoriesSection}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesContainer}
            >
              <CategoryChip
                label="All"
                icon="grid"
                selected={selectedCategory === 'All'}
                onPress={() => setSelectedCategory('All')}
              />
              {EXPERT_CATEGORIES.map((category) => (
                <CategoryChip
                  key={category.id}
                  label={category.name}
                  icon={category.icon as keyof typeof Ionicons.glyphMap}
                  selected={selectedCategory === category.id}
                  onPress={() => setSelectedCategory(category.id)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Usage Stats */}
          <GlassCard variant="heavy" style={styles.statsCard} shadow>
            <View style={styles.statsHeader}>
              <Ionicons name="call" size={24} color={COLORS.accent} />
              <Text style={styles.statsTitle}>Your Expert Calls</Text>
            </View>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>5/8</Text>
                <Text style={styles.statLabel}>Used This Month</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Total Calls</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>4.8⭐</Text>
                <Text style={styles.statLabel}>Avg Rating</Text>
              </View>
            </View>
          </GlassCard>

          {/* Experts List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Experts</Text>
            {filteredExperts.map((expert) => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </View>

          {/* Info */}
          <GlassCard variant="light" style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color={COLORS.info} />
            <Text style={styles.infoText}>
              Expert calls are 30-45 minutes. All conversations are confidential and
              recorded for your reference.
            </Text>
          </GlassCard>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const CategoryChip: React.FC<{
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
}> = ({ label, icon, selected, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <View style={[styles.categoryChip, selected && styles.categoryChipSelected]}>
      <Ionicons
        name={icon}
        size={18}
        color={selected ? COLORS.accent : COLORS.textSecondary}
      />
      <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const ExpertCard: React.FC<{ expert: any }> = ({ expert }) => (
  <TouchableOpacity activeOpacity={0.9}>
    <GlassCard variant="medium" style={styles.expertCard}>
      <View style={styles.expertHeader}>
        <View style={styles.expertAvatar}>
          <Ionicons name="person" size={32} color={COLORS.accent} />
        </View>
        <View style={styles.expertInfo}>
          <Text style={styles.expertName}>{expert.name}</Text>
          <Text style={styles.expertExpertise}>{expert.expertise}</Text>
          <Text style={styles.expertCategory}>{expert.category}</Text>
        </View>
        {expert.available ? (
          <View style={styles.availableBadge}>
            <View style={styles.availableDot} />
            <Text style={styles.availableText}>Available</Text>
          </View>
        ) : (
          <View style={styles.unavailableBadge}>
            <Text style={styles.unavailableText}>Busy</Text>
          </View>
        )}
      </View>

      <View style={styles.expertStats}>
        <View style={styles.expertStatItem}>
          <Ionicons name="briefcase" size={16} color={COLORS.textSecondary} />
          <Text style={styles.expertStatText}>{expert.experience}</Text>
        </View>
        <View style={styles.expertStatItem}>
          <Ionicons name="star" size={16} color={COLORS.warning} />
          <Text style={styles.expertStatText}>{expert.rating} Rating</Text>
        </View>
        <View style={styles.expertStatItem}>
          <Ionicons name="people" size={16} color={COLORS.textSecondary} />
          <Text style={styles.expertStatText}>
            {expert.consultations} consultations
          </Text>
        </View>
      </View>

      <View style={styles.expertActions}>
        <TouchableOpacity style={styles.viewProfileBtn}>
          <Text style={styles.viewProfileText}>View Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.bookCallBtn,
            !expert.available && styles.bookCallBtnDisabled,
          ]}
          disabled={!expert.available}
        >
          <Ionicons name="call" size={16} color={COLORS.primary} />
          <Text style={styles.bookCallText}>Book Call</Text>
        </TouchableOpacity>
      </View>
    </GlassCard>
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
  categoriesSection: {
    backgroundColor: COLORS.background,
    paddingVertical: SIZES.margin,
  },
  categoriesContainer: {
    paddingHorizontal: SIZES.padding,
    gap: SIZES.margin / 2,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 8,
  },
  categoryChipSelected: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderColor: COLORS.accent,
  },
  categoryText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginLeft: 8,
  },
  categoryTextSelected: {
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
  expertCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.margin,
  },
  expertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.margin,
  },
  expertAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: SIZES.margin,
  },
  expertInfo: {
    flex: 1,
  },
  expertName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  expertExpertise: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  expertCategory: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
  },
  availableBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 200, 83, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  availableDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  availableText: {
    fontSize: SIZES.tiny,
    color: COLORS.success,
    fontWeight: '600',
  },
  unavailableBadge: {
    backgroundColor: 'rgba(255, 59, 48, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  unavailableText: {
    fontSize: SIZES.tiny,
    color: COLORS.error,
    fontWeight: '600',
  },
  expertStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.margin,
    marginBottom: SIZES.margin,
  },
  expertStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expertStatText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  expertActions: {
    flexDirection: 'row',
    gap: SIZES.margin,
    paddingTop: SIZES.margin,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  viewProfileBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 12,
    borderRadius: SIZES.radius,
    alignItems: 'center',
  },
  viewProfileText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  bookCallBtn: {
    flex: 1,
    backgroundColor: COLORS.accent,
    paddingVertical: 12,
    borderRadius: SIZES.radius,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookCallBtnDisabled: {
    opacity: 0.5,
  },
  bookCallText: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '700',
    marginLeft: 6,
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

