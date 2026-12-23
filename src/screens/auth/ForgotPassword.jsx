import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  interpolate,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { ArrowLeft } from 'lucide-react-native';

// Change any text here
const CONTENT = {
  heading: 'Forgot password?',
  text: "No worries. Enter your email address and we'll help you reset your password.",
  emailLabel: 'Email address',
  emailPlaceholder: 'you@example.com',
  sendButton: 'Send Reset Link',
  backToLogin: 'Back to Login',
  emailRequiredTitle: 'Email required',
  emailRequiredMessage: 'Please enter your email address.',
  emailInvalidTitle: 'Invalid email',
  emailInvalidMessage: 'Please enter a valid email address.',
  successTitle: 'Request submitted',
  successMessage: 'Connect your backend to send a password-reset link.',
};

const COLORS = {
  primary: '#EA580C',
  primaryDark: '#C2410C',
  dark: '#101828',
  text: '#344054',
  muted: '#667085',
  placeholder: '#98A2B3',
  border: '#E4E7EC',
  inputBg: '#F9FAFB',
  white: '#FFFFFF',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Fade + slide up on mount
const useEntrance = (delay = 0) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }),
    );
  }, []);

  return useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: interpolate(progress.value, [0, 1], [20, 0]) }],
  }));
};

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const headerEntrance = useEntrance(0);
  const formEntrance = useEntrance(150);
  const footerEntrance = useEntrance(300);

  const handleReset = () => {
    const value = email.trim();

    if (!value) {
      Alert.alert(CONTENT.emailRequiredTitle, CONTENT.emailRequiredMessage);
      return;
    }

    if (!EMAIL_PATTERN.test(value)) {
      Alert.alert(CONTENT.emailInvalidTitle, CONTENT.emailInvalidMessage);
      return;
    }

    // Connect your password-reset API here.
    console.log('Password reset requested for:', value);

    Alert.alert(CONTENT.successTitle, CONTENT.successMessage);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            hitSlop={8}
          >
            <ArrowLeft size={20} color={COLORS.dark} />
          </Pressable>

          <View style={styles.content}>
            <Animated.View style={headerEntrance}>
              <Text style={styles.heading}>{CONTENT.heading}</Text>
              <Text style={styles.text}>{CONTENT.text}</Text>
            </Animated.View>

            <Animated.View style={[styles.form, formEntrance]}>
              <Text style={styles.label}>{CONTENT.emailLabel}</Text>
              <TextInput
                style={styles.input}
                placeholder={CONTENT.emailPlaceholder}
                placeholderTextColor={COLORS.placeholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="send"
                onSubmitEditing={handleReset}
              />

              <Pressable
                onPress={handleReset}
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.buttonText}>{CONTENT.sendButton}</Text>
              </Pressable>
            </Animated.View>
          </View>

          <Animated.View style={[styles.footer, footerEntrance]}>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>{CONTENT.backToLogin}</Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },

  /* Text */
  heading: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.6,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.muted,
    marginTop: 10,
  },

  /* Form */
  form: {
    marginTop: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    height: 54,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.inputBg,
    fontSize: 15,
    color: COLORS.dark,
    marginBottom: 20,
  },
  button: {
    height: 56,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  /* Footer */
  footer: {
    alignItems: 'center',
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 8,
  },
});