import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { GlassButton } from '../../components/GlassButton';
import { GlassCard } from '../../components/GlassCard';
import { Header } from '../../components/Header';
import { COLORS, SIZES } from '../../constants/theme';

export default function TwoFAScreen() {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<TextInput[]>([]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1500);
  };

  const handleResend = () => {
    // Implement resend logic
    console.log('Resend code');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="Two-Factor Authentication"
          subtitle="Secure your account"
          showBack
          onBackPress={() => router.back()}
        />

        <View style={styles.content}>
          <GlassCard variant="heavy" style={styles.card}>
            <View style={styles.iconContainer}>
              <Text style={styles.lockIcon}>🔐</Text>
            </View>

            <Text style={styles.title}>Enter Verification Code</Text>
            <Text style={styles.description}>
              We've sent a 6-digit verification code to your registered email and phone
              number.
            </Text>

            <View style={styles.codeContainer}>
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    if (ref) inputRefs.current[index] = ref;
                  }}
                  style={styles.codeInput}
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={({ nativeEvent }) =>
                    handleKeyPress(nativeEvent.key, index)
                  }
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                />
              ))}
            </View>

            <GlassButton
              title="Verify & Continue"
              onPress={handleVerify}
              variant="primary"
              size="large"
              loading={loading}
              icon="shield-checkmark"
              style={styles.verifyButton}
            />

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code?</Text>
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendButton}>Resend Code</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>

          <GlassCard variant="light" style={styles.securityNote}>
            <Text style={styles.securityTitle}>Why Two-Factor Authentication?</Text>
            <Text style={styles.securityText}>
              We take security seriously. 2FA ensures that only you can access your
              account, protecting your confidential business information and exclusive
              network access.
            </Text>
          </GlassCard>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
  },
  card: {
    marginBottom: SIZES.padding,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  lockIcon: {
    fontSize: 64,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SIZES.padding * 1.5,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.padding * 1.5,
  },
  codeInput: {
    width: 48,
    height: 56,
    borderRadius: SIZES.radius,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  verifyButton: {
    marginBottom: SIZES.padding,
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  resendButton: {
    fontSize: SIZES.small,
    color: COLORS.accent,
    fontWeight: '700',
  },
  securityNote: {
    marginBottom: SIZES.padding,
  },
  securityTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  securityText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});

