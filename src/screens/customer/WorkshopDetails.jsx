import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Wrench,
  MapPin,
  Star,
  Clock,
  Phone,
  Navigation,
  CheckCircle,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react-native';

const WorkshopDetails = ({ navigation, route }) => {
  const workshop = route?.params?.workshop || {
    name: 'City Auto Garage',
    category: 'Car & Bike Repair',
    address: 'Samanabad, Faisalabad, Pakistan',
    rating: 4.8,
    reviews: 124,
    distance: '1.2 km away',
    phone: '+923001234567',
    openingHours: '9:00 AM - 9:00 PM',
    status: 'Open',
    services: [
      'Engine Repair',
      'Oil Change',
      'Brake Service',
      'AC Repair',
      'General Maintenance',
    ],
    description:
      'Professional vehicle repair and maintenance services by experienced mechanics.',
  };

  const isOpen = workshop.status === 'Open' || workshop.open === true;
  const statusLabel = workshop.status || (workshop.open ? 'Open' : 'Closed');

  const openPhone = () => {
    if (!workshop.phone) {
      Alert.alert(
        'Contact unavailable',
        'This workshop has not added a phone number.',
      );
      return;
    }

    Linking.openURL(`tel:${workshop.phone}`).catch(() =>
      Alert.alert('Error', 'Unable to open the phone app.'),
    );
  };

  const openDirections = () => {
    const query = encodeURIComponent(workshop.address || workshop.name);
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
    ).catch(() => Alert.alert('Error', 'Unable to open maps.'));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={20} color="#101828" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Workshop Details</Text>
        <View style={styles.topSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Wrench size={36} color="#EA580C" />
          </View>
          <View style={styles.statusBadge}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isOpen ? '#15803D' : '#98A2B3' },
              ]}
            />
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.workshopName}>{workshop.name}</Text>
          <Text style={styles.category}>
            {workshop.category || workshop.type || 'Vehicle Repair Workshop'}
          </Text>

          <View style={styles.ratingRow}>
            <Star size={16} color="#F59E0B" fill="#F59E0B" />
            <Text style={styles.rating}>{workshop.rating ?? 'New'}</Text>
            <Text style={styles.reviewText}>
              {workshop.reviews != null
                ? `(${workshop.reviews})`
                : '(No reviews yet)'}
            </Text>
            {workshop.distance ? (
              <>
                <View style={styles.ratingDivider} />
                <Text style={styles.distance}>{workshop.distance}</Text>
              </>
            ) : null}
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={openPhone}
            activeOpacity={0.85}
          >
            <Phone size={18} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>Call Workshop</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={openDirections}
            activeOpacity={0.85}
          >
            <Navigation size={18} color="#EA580C" />
            <Text style={styles.secondaryButtonText}>Directions</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Workshop</Text>
          <Text style={styles.description}>
            {workshop.description ||
              'Workshop information has not been added yet.'}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <MapPin size={19} color="#EA580C" />
          </View>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>
              {workshop.address || 'Address unavailable'}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Clock size={19} color="#EA580C" />
          </View>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Opening Hours</Text>
            <Text style={styles.infoValue}>
              {workshop.openingHours || 'Contact workshop for timings'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Services</Text>
          <View style={styles.servicesList}>
            {(workshop.services || ['General Repair']).map((service, index) => (
              <View key={`${service}-${index}`} style={styles.serviceItem}>
                <CheckCircle size={17} color="#EA580C" />
                <Text style={styles.serviceText}>{service}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.trustCard}>
          <ShieldCheck size={22} color="#EA580C" />
          <View style={styles.trustTextContainer}>
            <Text style={styles.trustTitle}>Choose with confidence</Text>
            <Text style={styles.trustDescription}>
              Check the workshop's services and contact details before visiting.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={openDirections}
          activeOpacity={0.85}
        >
          <MapPin size={19} color="#FFFFFF" />
          <Text style={styles.bottomButtonText}>Visit This Workshop</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default WorkshopDetails;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  topSpacer: {
    width: 40,
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  hero: {
    height: 165,
    borderRadius: 16,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    position: 'absolute',
    right: 12,
    top: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#344054',
  },
  titleSection: {
    marginTop: 22,
  },
  workshopName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.5,
  },
  category: {
    fontSize: 14,
    color: '#667085',
    marginTop: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  reviewText: {
    fontSize: 13,
    color: '#667085',
  },
  ratingDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#98A2B3',
    marginHorizontal: 2,
  },
  distance: {
    fontSize: 13,
    color: '#667085',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  primaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryButtonText: {
    color: '#EA580C',
    fontWeight: '700',
    fontSize: 14,
  },
  section: {
    marginTop: 26,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 10,
  },
  description: {
    color: '#667085',
    fontSize: 14,
    lineHeight: 22,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#667085',
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 14,
    color: '#101828',
    fontWeight: '600',
    lineHeight: 20,
  },
  servicesList: {
    gap: 10,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  serviceText: {
    fontSize: 14,
    color: '#344054',
    fontWeight: '500',
    flex: 1,
  },
  trustCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    borderRadius: 14,
    marginTop: 24,
  },
  trustTextContainer: {
    flex: 1,
  },
  trustTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 4,
  },
  trustDescription: {
    fontSize: 12,
    color: '#667085',
    lineHeight: 18,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
  },
  bottomButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bottomButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
