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
import { COLORS, SIZES } from '../../constants/theme';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push('/auth/twofa');
    }, 1500);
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
              title="Welcome Back"
              subtitle="Sign in to your account"
              showBack
              onBackPress={() => router.back()}
            />

            <GlassCard variant="heavy" style={styles.formCard}>
              <Text style={styles.formTitle}>Sign In</Text>
              <Text style={styles.formSubtitle}>
                Enter your credentials to access the boardroom
              </Text>

              <View style={styles.form}>
                <GlassInput
                  label="Email Address"
                  placeholder="your@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon="mail"
                />

                <GlassInput
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  icon="lock-closed"
                />

                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>

                <GlassButton
                  title="Sign In"
                  onPress={handleLogin}
                  variant="primary"
                  size="large"
                  loading={loading}
                  icon="log-in"
                />
              </View>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity
                onPress={() => router.push('/auth/register')}
                style={styles.registerLink}
              >
                <Text style={styles.registerText}>
                  Don't have an account?{' '}
                  <Text style={styles.registerTextBold}>Request Invitation</Text>
                </Text>
              </TouchableOpacity>
            </GlassCard>

            {/* Security Notice */}
            <GlassCard variant="light" style={styles.securityCard}>
              <View style={styles.securityRow}>
                <Text style={styles.securityIcon}>🔒</Text>
                <View style={styles.securityTextContainer}>
                  <Text style={styles.securityTitle}>Secure & Confidential</Text>
                  <Text style={styles.securityDescription}>
                    All communications are encrypted and protected by NDA
                  </Text>
                </View>
              </View>
            </GlassCard>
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
  },
  form: {
    marginTop: SIZES.margin,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: SIZES.padding,
  },
  forgotPasswordText: {
    fontSize: SIZES.small,
    color: COLORS.accent,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SIZES.padding,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dividerText: {
    fontSize: SIZES.small,
    color: COLORS.textMuted,
    marginHorizontal: SIZES.margin,
    fontWeight: '600',
  },
  registerLink: {
    alignItems: 'center',
  },
  registerText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  registerTextBold: {
    color: COLORS.accent,
    fontWeight: '700',
  },
  securityCard: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.margin,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  securityIcon: {
    fontSize: 32,
    marginRight: SIZES.margin,
  },
  securityTextContainer: {
    flex: 1,
  },
  securityTitle: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  securityDescription: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
});

