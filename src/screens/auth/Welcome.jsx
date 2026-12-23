import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Change any text here
const CONTENT = {
  heading: 'Your journey, made easier.',
  text: 'Find trusted workshops and connect with mechanics whenever you need them.',
  customerButton: "I'm a Customer",
  mechanicButton: "I'm a Mechanic",
  loginPrompt: 'Already have an account?',
  loginLink: 'Log in',
};

const COLORS = {
  primary: '#EA580C',
  primaryDark: '#C2410C',
  dark: '#101828',
  muted: '#667085',
  border: '#D0D5DD',
  white: '#FFFFFF',
};

const Welcome = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.content}>
          <Image
            source={require('../../assets/welcome.png')}
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.heading}>{CONTENT.heading}</Text>
          <Text style={styles.text}>{CONTENT.text}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => navigation.navigate('RegisterHome', { role: 'customer' })}
            style={({ pressed }) => [
              styles.button,
              styles.primaryButton,
              pressed && styles.primaryPressed,
            ]}
          >
            <Text style={styles.primaryText}>{CONTENT.customerButton}</Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('RegisterHome', { role: 'Machanic' })}
            style={({ pressed }) => [
              styles.button,
              styles.secondaryButton,
              pressed && styles.secondaryPressed,
            ]}
          >
            <Text style={styles.secondaryText}>{CONTENT.mechanicButton}</Text>
          </Pressable>

          <View style={styles.loginRow}>
            <Text style={styles.loginPrompt}>{CONTENT.loginPrompt} </Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>{CONTENT.loginLink}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 220,
    marginBottom: 32,
  },
  heading: {
    fontSize: 34,
    lineHeight: 42,
    fontWeight: '800',
    color: COLORS.dark,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.muted,
    marginTop: 14,
  },
  actions: {
    gap: 12,
  },
  button: {
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  primaryPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  primaryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryPressed: {
    backgroundColor: '#F9FAFB',
  },
  secondaryText: {
    color: COLORS.dark,
    fontSize: 16,
    fontWeight: '700',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  loginPrompt: {
    color: COLORS.muted,
    fontSize: 14,
  },
  loginLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});