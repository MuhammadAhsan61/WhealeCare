import React from 'react';
import { Image, Text, View, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ArrowLeft, ChevronRight, Mail, Phone, PhoneIcon, ShieldCheck } from 'lucide-react-native';

const ORANGE = '#EA580C';
const DARK = '#101828';
const GRAY = '#667085';
const LIGHT_GRAY = '#98A2B3';
const BORDER = '#E4E7EC';

// One row button (used for Phone and Google)
const OptionRow = ({ label, icon, onPress }) => (
  <TouchableOpacity style={styles.row} onPress={onPress}>
    <View style={styles.iconBox}>{icon}</View>
    <Text style={styles.rowText}>{label}</Text>
    <ChevronRight size={20} color={LIGHT_GRAY} />
  </TouchableOpacity>
);

const Register = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />

      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={DARK} />
        </TouchableOpacity>

        <View style={styles.middle}>
          <Animated.View entering={FadeInDown.duration(550)}>
            {/* Replace this with your own app logo */}
            <View style={styles.logo}>
              <ShieldCheck size={30} color="white" />
            </View>

            <Text style={styles.heading}>Create your account</Text>
            <Text style={styles.subText}>
              Choose how you would like to sign up and get started in minutes.
            </Text>
          </Animated.View>

          <Animated.View style={styles.options} entering={FadeInDown.delay(150).duration(550)}>
            <TouchableOpacity style={styles.emailButton} onPress={() => console.log('Email')}>
              <Mail size={20} color="white" />
              <Text onPress={() => { navigation.navigate('EmailRegister') }} style={styles.emailText}>Sign up with Email</Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.line} />
            </View>

            <OptionRow
              label="Phone number"
              icon={<PhoneIcon size={20} color={ORANGE} />}
              onPress={() => console.log('Phone')}
            />
            <OptionRow
              label="Google"
              icon={<Image source={require('../../assets/google.png')} style={styles.googleLogo} />}
              onPress={() => console.log('Google')}
            />
          </Animated.View>
        </View>

        <Animated.View entering={FadeInDown.delay(300).duration(550)}>
          <Text style={styles.terms}>
            By continuing, you agree to our <Text style={styles.link}>Terms of Service</Text> and{' '}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>

          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
              Log in
            </Text>
          </Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'white' },
  container: { flex: 1, width: '100%', maxWidth: 500, alignSelf: 'center', padding: 24 },
  middle: { flex: 1, justifyContent: 'center' },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  heading: { fontSize: 32, fontWeight: '800', color: DARK },
  subText: { fontSize: 16, lineHeight: 24, color: GRAY, marginTop: 10 },

  options: { marginTop: 36, gap: 12 },
  emailButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: ORANGE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emailText: { color: 'white', fontSize: 16, fontWeight: '700' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 12 },
  line: { flex: 1, height: 1, backgroundColor: BORDER },
  dividerText: { color: LIGHT_GRAY, fontSize: 13 },

  row: {
    height: 62,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowText: { flex: 1, fontSize: 16, fontWeight: '600', color: DARK },
  googleLogo: { width: 22, height: 22 },

  terms: { fontSize: 12, lineHeight: 18, color: LIGHT_GRAY, textAlign: 'center' },
  link: { color: DARK, fontWeight: '600' },
  loginText: { fontSize: 14, color: GRAY, textAlign: 'center', marginTop: 16 },
  loginLink: { color: ORANGE, fontWeight: '700' },
}); 