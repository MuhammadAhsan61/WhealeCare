import React, { useState } from 'react';
import { Image, Text, View, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

const ORANGE = '#EA580C';
const DARK = '#101828';
const GRAY = '#667085';
const BORDER = '#E4E7EC';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) return;
    // Connect your login API here
  };

  const handleGoogle = () => {
    // Connect your Google login here
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={DARK} />
        </TouchableOpacity>

        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.subText}>Log in to find trusted workshops near you.</Text>

        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={[styles.inputBox, styles.input]}
          placeholder="you@example.com"
          placeholderTextColor={GRAY}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor={GRAY}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <Text style={styles.link} onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? 'Hide' : 'Show'}
          </Text>
        </View>

        <Text
          style={[styles.link, styles.forgot]}
          onPress={() => navigation.navigate('ForgotPassword')}
        >
          Forgot password?
        </Text>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.divider}>or continue with</Text>

        <TouchableOpacity style={styles.googleButton} onPress={handleGoogle}>
          <Image source={require('../../assets/google.png')} style={styles.googleLogo} />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>



        <Text style={styles.signUp}>
          Don't have an account?{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            Sign up
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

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

  heading: { fontSize: 32, fontWeight: '800', color: DARK },
  subText: { fontSize: 16, color: GRAY, marginTop: 8, marginBottom: 28 },

  label: { fontSize: 14, fontWeight: '600', color: DARK, marginBottom: 8 },
  inputBox: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  input: { flex: 1, fontSize: 15, color: DARK },

  link: { color: ORANGE, fontWeight: '700' },
  forgot: { alignSelf: 'flex-end', marginBottom: 24 },

  loginButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: { color: 'white', fontSize: 16, fontWeight: '700' },

  divider: { textAlign: 'center', color: GRAY, marginVertical: 22 },

  googleButton: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleLogo: { width: 22, height: 22 },
  googleText: { color: DARK, fontSize: 16, fontWeight: '600' },

  signUp: { textAlign: 'center', color: GRAY, marginTop: 28 },
}); 