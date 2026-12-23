import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft, UserRound, Mail, LockKeyhole, Eye, EyeOff } from 'lucide-react-native';

const ORANGE = '#EA580C';
const DARK = '#101828';
const GRAY = '#667085';
const LIGHT_GRAY = '#98A2B3';
const BORDER = '#E4E7EC';

// Kept outside the screen so the keyboard stays open while typing
const Field = ({ label, icon: Icon, right, ...props }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputBox}>
      <Icon size={19} color={LIGHT_GRAY} />
      <TextInput
        style={styles.input}
        placeholderTextColor={LIGHT_GRAY}
        autoCorrect={false}
        {...props}
      />
      {right}
    </View>
  </View>
);

const EmailRegister = ({ navigation }) => {

  const [state, setState] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = e => setState({ ...state, [e.target.name]: e.target.value })

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Missing information', 'Please complete all fields.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Your password must contain at least 6 characters.');
      return;
    }

    // Connect your registration API here, then go to Login.
    navigation.navigate('Login');
  };

  const EyeIcon = showPassword ? EyeOff : Eye;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ArrowLeft size={20} color={DARK} />
          </TouchableOpacity>

          <Animated.View entering={FadeInDown.duration(550)}>
            <Text style={styles.heading}>Sign up with Email</Text>
            <Text style={styles.subText}>Enter your details to create your account.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).duration(550)}>
            <Field
              label="Full name"
              icon={UserRound}
              placeholder="Enter your full name"
              name='fullName'
              onChangeText={handleChange}
              autoCapitalize="words"
            />
            <Field
              label="Email address"
              icon={Mail}
              name='email'
              placeholder="you@example.com"
              onChangeText={handleChange}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Field
              label="Password"
              icon={LockKeyhole}
              name='password'
              placeholder="At least 6 characters"
              onChangeText={handleChange}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              right={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <EyeIcon size={19} color={GRAY} />
                </TouchableOpacity>
              }
            />

            <Field
              label="Confirm Password"
              icon={LockKeyhole}
              name='ConfirmPassword'
              placeholder="At least 6 characters"
              onChangeText={handleChange}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              right={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <EyeIcon size={19} color={GRAY} />
                </TouchableOpacity>
              }
            />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
                Log in
              </Text>
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EmailRegister;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'white' },
  container: { width: '100%', maxWidth: 500, alignSelf: 'center', padding: 24 },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },

  heading: { fontSize: 30, fontWeight: '800', color: DARK },
  subText: { fontSize: 15, color: GRAY, marginTop: 8, marginBottom: 28 },

  field: { marginBottom: 18 },
  label: { fontSize: 13, fontWeight: '600', color: DARK, marginBottom: 8 },
  inputBox: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#F9FAFB',
  },
  input: { flex: 1, height: '100%', fontSize: 15, color: DARK },

  button: {
    height: 56,
    borderRadius: 14,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },

  loginText: { fontSize: 14, color: GRAY, textAlign: 'center', marginTop: 20 },
  loginLink: { color: ORANGE, fontWeight: '700' },
});