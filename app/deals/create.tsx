import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { GlassInput } from '../../components/GlassInput';
import { Header } from '../../components/Header';
import { DEAL_TYPES } from '../../constants/data';
import { COLORS, SIZES } from '../../constants/theme';

export default function CreateDealScreen() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    valueRange: '',
    industry: '',
    location: '',
    requirements: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.back();
    }, 2000);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
              title="Post New Deal"
              subtitle="Share your opportunity"
              showBack
              onBackPress={() => router.back()}
            />

            {/* Deal Type Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Deal Type</Text>
              <View style={styles.typeGrid}>
                {DEAL_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type.id}
                    onPress={() => setSelectedType(type.id)}
                    activeOpacity={0.8}
                    style={styles.typeCardWrapper}
                  >
                    <GlassCard
                      variant={selectedType === type.id ? 'heavy' : 'light'}
                      style={[
                        styles.typeCard,
                        selectedType === type.id && styles.typeCardSelected,
                      ]}
                    >
                      <Ionicons
                        name={type.icon as keyof typeof Ionicons.glyphMap}
                        size={24}
                        color={selectedType === type.id ? COLORS.accent : COLORS.textSecondary}
                      />
                      <Text
                        style={[
                          styles.typeLabel,
                          selectedType === type.id && styles.typeLabelSelected,
                        ]}
                      >
                        {type.label}
                      </Text>
                    </GlassCard>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Deal Details Form */}
            <GlassCard variant="medium" style={styles.formCard}>
              <Text style={styles.formTitle}>Deal Details</Text>

              <GlassInput
                label="Deal Title"
                placeholder="Brief, compelling title"
                value={formData.title}
                onChangeText={(text) => updateField('title', text)}
                icon="document-text"
              />

              <GlassInput
                label="Description"
                placeholder="Detailed description of opportunity"
                value={formData.description}
                onChangeText={(text) => updateField('description', text)}
                multiline
                numberOfLines={4}
                style={{ height: 100, textAlignVertical: 'top' }}
                icon="create"
              />

              <GlassInput
                label="Value Range"
                placeholder="E.g., ₹1-2 Cr, ₹50L"
                value={formData.valueRange}
                onChangeText={(text) => updateField('valueRange', text)}
                icon="cash"
              />

              <GlassInput
                label="Industry"
                placeholder="Your industry sector"
                value={formData.industry}
                onChangeText={(text) => updateField('industry', text)}
                icon="briefcase"
              />

              <GlassInput
                label="Location"
                placeholder="Where is this opportunity based?"
                value={formData.location}
                onChangeText={(text) => updateField('location', text)}
                icon="location"
              />

              <GlassInput
                label="Requirements"
                placeholder="What are you looking for?"
                value={formData.requirements}
                onChangeText={(text) => updateField('requirements', text)}
                multiline
                numberOfLines={3}
                style={{ height: 80, textAlignVertical: 'top' }}
                icon="list"
              />
            </GlassCard>

            {/* Info Box */}
            <GlassCard variant="light" style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="shield-checkmark" size={24} color={COLORS.accent} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>Moderation Notice</Text>
                  <Text style={styles.infoText}>
                    All deals are reviewed before publishing to ensure quality and
                    relevance. You'll be notified within 24 hours.
                  </Text>
                </View>
              </View>
            </GlassCard>

            {/* Submit Button */}
            <View style={styles.buttonContainer}>
              <GlassButton
                title="Submit for Review"
                onPress={handleSubmit}
                variant="primary"
                size="large"
                loading={loading}
                icon="send"
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.padding * 2,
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
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    gap: SIZES.margin,
  },
  typeCardWrapper: {
    width: '30%',
    minWidth: 100,
  },
  typeCard: {
    alignItems: 'center',
    paddingVertical: SIZES.margin,
  },
  typeCardSelected: {
    borderColor: COLORS.accent,
    borderWidth: 1.5,
  },
  typeLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  typeLabelSelected: {
    color: COLORS.accent,
  },
  formCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  formTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  infoCard: {
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoTextContainer: {
    flex: 1,
    marginLeft: SIZES.margin,
  },
  infoTitle: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  infoText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  buttonContainer: {
    paddingHorizontal: SIZES.padding,
  },
});

