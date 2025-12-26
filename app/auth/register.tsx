import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { GlassInput } from '../../components/GlassInput';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';

export default function RegisterScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    revenue: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Navigate to verification submission or success screen
      router.push('/auth/login');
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
              title="Request Invitation"
              subtitle="Join the elite network"
              showBack
              onBackPress={() => router.back()}
            />

            <GlassCard variant="heavy" style={styles.formCard}>
              <Text style={styles.formTitle}>Application Form</Text>
              <Text style={styles.formSubtitle}>
                Complete your profile for verification. All information is confidential.
              </Text>

              <View style={styles.form}>
                <GlassInput
                  label="Full Name"
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChangeText={(text) => updateField('fullName', text)}
                  icon="person"
                />

                <GlassInput
                  label="Email Address"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChangeText={(text) => updateField('email', text)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon="mail"
                />

                <GlassInput
                  label="Phone Number"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChangeText={(text) => updateField('phone', text)}
                  keyboardType="phone-pad"
                  icon="call"
                />

                <GlassInput
                  label="Company Name"
                  placeholder="Your company"
                  value={formData.company}
                  onChangeText={(text) => updateField('company', text)}
                  icon="business"
                />

                <GlassInput
                  label="Industry"
                  placeholder="E.g., Technology, Healthcare"
                  value={formData.industry}
                  onChangeText={(text) => updateField('industry', text)}
                  icon="briefcase"
                />

                <GlassInput
                  label="Annual Revenue (INR)"
                  placeholder="E.g., 5 Crore, 50 Crore"
                  value={formData.revenue}
                  onChangeText={(text) => updateField('revenue', text)}
                  icon="trending-up"
                />

                <GlassInput
                  label="Password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChangeText={(text) => updateField('password', text)}
                  secureTextEntry
                  icon="lock-closed"
                />

                <GlassInput
                  label="Confirm Password"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChangeText={(text) => updateField('confirmPassword', text)}
                  secureTextEntry
                  icon="lock-closed"
                />

                <GlassButton
                  title="Submit Application"
                  onPress={handleRegister}
                  variant="primary"
                  size="large"
                  loading={loading}
                  icon="checkmark-circle"
                />
              </View>
            </GlassCard>

            {/* Info Cards */}
            <GlassCard variant="light" style={styles.infoCard}>
              <Text style={styles.infoTitle}>What Happens Next?</Text>
              <View style={styles.stepContainer}>
                <Step number="1" text="Application Review (24-48 hours)" />
                <Step number="2" text="CA-led Revenue Verification" />
                <Step number="3" text="Background & Business Check" />
                <Step number="4" text="Approval & Onboarding" />
              </View>
            </GlassCard>

            <GlassCard variant="light" style={styles.privacyCard}>
              <Text style={styles.privacyText}>
                🔒 All information is encrypted and protected under strict confidentiality
                agreements. We do not share your data with any third parties.
              </Text>
            </GlassCard>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const Step: React.FC<{ number: string; text: string }> = ({ number, text }) => (
  <View style={styles.step}>
    <View style={styles.stepNumber}>
      <Text style={styles.stepNumberText}>{number}</Text>
    </View>
    <Text style={styles.stepText}>{text}</Text>
  </View>
);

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
  formCard: {
    margin: SIZES.padding,
    marginTop: SIZES.margin,
  },
  formTitle: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  formSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding,
    lineHeight: 20,
  },
  form: {
    marginTop: SIZES.margin,
  },
  infoCard: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.margin,
  },
  infoTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.margin,
  },
  stepContainer: {
    gap: SIZES.margin,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderWidth: 1,
    borderColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.margin,
  },
  stepNumberText: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
  },
  stepText: {
    flex: 1,
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  privacyCard: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.margin,
  },
  privacyText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    lineHeight: 18,
    textAlign: 'center',
  },
});

