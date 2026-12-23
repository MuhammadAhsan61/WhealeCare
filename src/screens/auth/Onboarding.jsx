import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  FlatList,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  MapPin,
  Wrench,
  MessageCircle,
  Phone,
  Star,
  ArrowRight,
  Navigation,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const ONBOARDING_KEY = 'bedrive_onboarding_completed';

const slides = [
  {
    id: '1',
    title: 'Find Workshops Near You',
    description:
      'Discover nearby car and bike workshops and find the right help whenever your vehicle needs attention.',
    icon: MapPin,
    label: 'NEARBY WORKSHOPS',
    badgeText: 'Nearby',
    badgeIcon: Navigation,
  },
  {
    id: '2',
    title: 'Choose Your Mechanic',
    description:
      'Explore workshop details, available services, customer ratings, and directions before you visit.',
    icon: Wrench,
    label: 'TRUSTED SERVICE',
    badgeText: '4.8 Rating',
    badgeIcon: Star,
    badgeFilled: true,
  },
  {
    id: '3',
    title: 'Connect With Experts',
    description:
      'Contact workshop owners, ask questions, and arrange your vehicle repair with less hassle.',
    icon: MessageCircle,
    label: 'EASY COMMUNICATION',
    badgeText: 'Stay connected',
    badgeIcon: Phone,
  },
];

const Onboarding = ({ navigation }) => {
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
        if (completed === 'true') {
          navigation.replace('Welcome');
          return;
        }
      } catch (error) {
        console.log('Onboarding check failed:', error);
      }

      setChecking(false);
    };

    checkOnboarding();
  }, [navigation]);

  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.log('Could not save onboarding status:', error);
    }

    navigation.replace('Welcome');
  };

  const handleNext = () => {
    if (activeIndex === slides.length - 1) {
      finishOnboarding();
      return;
    }

    const nextIndex = activeIndex + 1;
    setActiveIndex(nextIndex);
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  };

  const renderSlide = ({ item }) => {
    const Icon = item.icon;
    const BadgeIcon = item.badgeIcon;

    return (
      <View style={styles.slide}>
        <View style={styles.illustrationArea}>
          <View style={styles.circleOuter}>
            <View style={styles.circleMiddle}>
              <View style={styles.iconContainer}>
                <Icon size={62} color="#FFFFFF" strokeWidth={1.7} />
              </View>
            </View>
          </View>

          <View style={styles.floatingCard}>
            <BadgeIcon
              size={16}
              color={item.badgeFilled ? '#F59E0B' : '#EA580C'}
              fill={item.badgeFilled ? '#F59E0B' : 'none'}
            />
            <Text style={styles.floatingText}>{item.badgeText}</Text>
          </View>
        </View>

        <View style={styles.textArea}>
          <View style={styles.eyebrow}>
            <View style={styles.eyebrowDot} />
            <Text style={styles.eyebrowText}>{item.label}</Text>
          </View>

          <Text style={styles.slideTitle}>{item.title}</Text>
          <Text style={styles.slideDescription}>{item.description}</Text>
        </View>
      </View>
    );
  };

  if (checking) {
    return <SafeAreaView style={styles.safeArea} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <Wrench size={18} color="#FFFFFF" />
          </View>
          <Text style={styles.brandText}>
            Be<Text style={styles.brandAccent}>Drive</Text>
          </Text>
        </View>

        {activeIndex < slides.length - 1 ? (
          <TouchableOpacity onPress={finishOnboarding} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.skipPlaceholder} />
        )}
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      <View style={styles.bottomSection}>
        <View style={styles.pagination}>
          {slides.map((slide, index) => (
            <View
              key={slide.id}
              style={[
                styles.paginationDot,
                activeIndex === index && styles.paginationActive,
              ]}
            />
          ))}
        </View>

        <Text style={styles.stepText}>
          0{activeIndex + 1} of 0{slides.length}
        </Text>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextButtonText}>
            {activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <ArrowRight size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.hintText}>
          Your journey to easier vehicle care starts here.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#101828',
  },
  brandAccent: {
    color: '#EA580C',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#667085',
    padding: 6,
  },
  skipPlaceholder: {
    width: 40,
  },
  slide: {
    width,
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  illustrationArea: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  circleOuter: {
    width: 232,
    height: 232,
    borderRadius: 116,
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleMiddle: {
    width: 186,
    height: 186,
    borderRadius: 93,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 116,
    height: 116,
    borderRadius: 32,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  floatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#344054',
  },
  textArea: {
    alignItems: 'center',
  },
  eyebrow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 16,
  },
  eyebrowDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EA580C',
  },
  eyebrowText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
    letterSpacing: 0.8,
  },
  slideTitle: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '800',
    color: '#101828',
    textAlign: 'center',
    letterSpacing: -0.6,
  },
  slideDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: '#667085',
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 320,
  },
  bottomSection: {
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
    backgroundColor: '#FFFFFF',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginBottom: 8,
  },
  paginationDot: {
    height: 6,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#E4E7EC',
  },
  paginationActive: {
    width: 26,
    backgroundColor: '#EA580C',
  },
  stepText: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#98A2B3',
    marginBottom: 14,
  },
  nextButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  hintText: {
    marginTop: 14,
    fontSize: 12,
    color: '#98A2B3',
    textAlign: 'center',
  },
});
