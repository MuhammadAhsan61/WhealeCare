import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  MapPin,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Star,
  ArrowRight,
  Wrench,
  CarFront,
  Bike,
  Truck,
} from 'lucide-react-native';

const categories = [
  { id: '1', name: 'Cars', Icon: CarFront },
  { id: '2', name: 'Bikes', Icon: Bike },
  { id: '3', name: 'Vans', Icon: Truck },
  { id: '4', name: 'Other', Icon: Wrench },
];

const workshops = [
  {
    id: '1',
    name: 'AutoCare Workshop',
    type: 'Car repair & maintenance',
    distance: '1.2 km away',
    rating: '4.8',
    reviews: '120 reviews',
    category: 'Cars',
    open: true,
  },
  {
    id: '2',
    name: 'BikeFix Garage',
    type: 'Motorcycle specialist',
    distance: '2.4 km away',
    rating: '4.6',
    reviews: '86 reviews',
    category: 'Bikes',
    open: true,
  },
  {
    id: '3',
    name: 'Pro Mechanics',
    type: 'General vehicle repair',
    distance: '3.1 km away',
    rating: '4.7',
    reviews: '94 reviews',
    category: 'Other',
    open: false,
  },
];

const Home = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Cars');

  const filteredWorkshops = workshops.filter(
    item =>
      item.category === selectedCategory &&
      `${item.name} ${item.type}`.toLowerCase().includes(search.toLowerCase()),
  );

  const openWorkshop = item => {
    navigation.getParent()?.navigate('WorkshopDetails', { workshop: item });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.brandRow}>
              <View style={styles.logo}>
                <Wrench size={18} color="#FFFFFF" strokeWidth={2.3} />
              </View>
              <Text style={styles.brand}>
                My Be <Text style={styles.brandAccent}>Drive</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={styles.locationRow}
              onPress={() => console.log('Choose location')}
              activeOpacity={0.7}
            >
              <MapPin size={15} color="#EA580C" />
              <Text style={styles.locationText}>Choose your location</Text>
              <ChevronDown size={15} color="#667085" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.avatarButton}
            onPress={() => navigation.navigate('Profile')}
            activeOpacity={0.8}
          >
            <Text style={styles.avatarText}>U</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.greeting}>FIND YOUR NEXT</Text>
          <Text style={styles.title}>Trusted vehicle</Text>
          <Text style={styles.titleAccent}>workshop.</Text>
          <Text style={styles.subtitle}>
            Reliable mechanics, right around the corner.
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Search size={19} color="#98A2B3" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workshops or services"
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('NearbyWorkshops')}
            activeOpacity={0.8}
          >
            <SlidersHorizontal size={17} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Vehicle categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your vehicle</Text>
            <Text style={styles.sectionHint}>Choose a type</Text>
          </View>

          <View style={styles.categories}>
            {categories.map(({ id, name, Icon }) => {
              const selected = selectedCategory === name;

              return (
                <TouchableOpacity
                  key={id}
                  style={[styles.category, selected && styles.categorySelected]}
                  onPress={() => setSelectedCategory(name)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      selected && styles.categoryIconSelected,
                    ]}
                  >
                    <Icon
                      size={22}
                      color={selected ? '#FFFFFF' : '#344054'}
                      strokeWidth={1.8}
                    />
                  </View>
                  <Text
                    style={[
                      styles.categoryName,
                      selected && styles.categoryNameSelected,
                    ]}
                  >
                    {name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Promo card */}
        <View style={styles.promoCard}>
          <View style={styles.promoContent}>
            <View style={styles.promoBadge}>
              <Text style={styles.promoBadgeText}>MY BE DRIVE</Text>
            </View>
            <Text style={styles.promoTitle}>Car trouble?</Text>
            <Text style={styles.promoTitle}>We've got you.</Text>
            <Text style={styles.promoSubtitle}>
              Discover trusted workshops nearby.
            </Text>
            <TouchableOpacity
              style={styles.promoButton}
              onPress={() => navigation.navigate('NearbyWorkshops')}
              activeOpacity={0.85}
            >
              <Text style={styles.promoButtonText}>Find a workshop</Text>
              <ArrowRight size={15} color="#EA580C" />
            </TouchableOpacity>
          </View>

          <View style={styles.promoIllustration}>
            <Wrench size={46} color="#FFFFFF" strokeWidth={1.5} />
          </View>
        </View>

        {/* Nearby workshops */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Nearby workshops</Text>
              <Text style={styles.sectionHint}>
                Places to get you moving again
              </Text>
            </View>

            <TouchableOpacity
              style={styles.seeAll}
              onPress={() => navigation.navigate('NearbyWorkshops')}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllText}>See all</Text>
              <ArrowRight size={14} color="#EA580C" />
            </TouchableOpacity>
          </View>

          {filteredWorkshops.length > 0 ? (
            filteredWorkshops.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.workshopCard}
                onPress={() => openWorkshop(item)}
                activeOpacity={0.85}
              >
                <View style={styles.workshopIcon}>
                  <Wrench size={24} color="#EA580C" strokeWidth={1.8} />
                </View>

                <View style={styles.workshopInfo}>
                  <Text style={styles.workshopName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.workshopType} numberOfLines={1}>
                    {item.type}
                  </Text>

                  <View style={styles.workshopMeta}>
                    <MapPin size={12} color="#98A2B3" />
                    <Text style={styles.distance}>{item.distance}</Text>
                    <Star size={12} color="#F59E0B" fill="#F59E0B" />
                    <Text style={styles.rating}>{item.rating}</Text>
                  </View>
                </View>

                <View style={styles.workshopRight}>
                  <View
                    style={[
                      styles.statusBadge,
                      !item.open && styles.closedBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        !item.open && styles.closedText,
                      ]}
                    >
                      {item.open ? 'Open' : 'Closed'}
                    </Text>
                  </View>
                  <ArrowRight size={16} color="#98A2B3" />
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Search size={24} color="#98A2B3" />
              <Text style={styles.emptyTitle}>No workshops found</Text>
              <Text style={styles.emptySubtitle}>
                Try another search or vehicle type.
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.footer}>MY BE DRIVE · KEEP MOVING</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  headerLeft: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  brand: {
    fontSize: 19,
    fontWeight: '800',
    color: '#101828',
  },
  brandAccent: {
    color: '#EA580C',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#667085',
  },
  avatarButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#EA580C',
  },
  welcome: {
    marginBottom: 22,
  },
  greeting: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#667085',
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.6,
  },
  titleAccent: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '800',
    color: '#EA580C',
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 14,
    color: '#667085',
    marginTop: 8,
  },
  searchBox: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#F9FAFB',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 8,
    marginBottom: 26,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#101828',
    paddingVertical: 0,
  },
  filterButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: 26,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#101828',
  },
  sectionHint: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  categories: {
    flexDirection: 'row',
    gap: 10,
  },
  category: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  categorySelected: {
    borderColor: '#EA580C',
    backgroundColor: '#FFF7ED',
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryIconSelected: {
    backgroundColor: '#EA580C',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#667085',
  },
  categoryNameSelected: {
    color: '#EA580C',
    fontWeight: '700',
  },
  promoCard: {
    backgroundColor: '#EA580C',
    borderRadius: 16,
    padding: 20,
    marginBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoContent: {
    flex: 1,
  },
  promoBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 12,
  },
  promoBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  promoTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  promoSubtitle: {
    fontSize: 13,
    color: '#FFEDD5',
    marginTop: 6,
  },
  promoButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 14,
  },
  promoButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EA580C',
  },
  promoIllustration: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EA580C',
  },
  workshopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  workshopIcon: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workshopInfo: {
    flex: 1,
    marginLeft: 12,
  },
  workshopName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  workshopType: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  workshopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  distance: {
    fontSize: 11,
    color: '#667085',
    marginRight: 6,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: '#344054',
  },
  workshopRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    marginLeft: 8,
  },
  statusBadge: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  closedBadge: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E4E7EC',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#15803D',
  },
  closedText: {
    color: '#667085',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#F9FAFB',
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 4,
  },
  footer: {
    textAlign: 'center',
    color: '#98A2B3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
