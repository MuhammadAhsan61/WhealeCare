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
import MapView, { Marker, Callout } from 'react-native-maps';
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  Clock,
  Navigation,
  Wrench,
} from 'lucide-react-native';

const workshops = [
  {
    id: '1',
    name: 'AutoCare Workshop',
    type: 'Car repair & maintenance',
    distance: '1.2 km',
    rating: '4.8',
    open: true,
    coordinate: { latitude: 31.418, longitude: 73.079 },
  },
  {
    id: '2',
    name: 'BikeFix Garage',
    type: 'Motorcycle specialist',
    distance: '2.4 km',
    rating: '4.6',
    open: true,
    coordinate: { latitude: 31.423, longitude: 73.086 },
  },
  {
    id: '3',
    name: 'Pro Mechanics',
    type: 'General vehicle repair',
    distance: '3.1 km',
    rating: '4.7',
    open: false,
    coordinate: { latitude: 31.411, longitude: 73.07 },
  },
];

const NearbyWorkshops = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selectedWorkshop, setSelectedWorkshop] = useState(workshops[0]);

  const filteredWorkshops = workshops.filter(
    workshop =>
      workshop.name.toLowerCase().includes(search.toLowerCase()) ||
      workshop.type.toLowerCase().includes(search.toLowerCase()),
  );

  const openDetails = workshop => {
    navigation.getParent()?.navigate('WorkshopDetails', { workshop });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>Nearby Workshops</Text>
            <Text style={styles.subtitle}>
              Find trusted mechanics around you
            </Text>
          </View>
          <View style={styles.headerIcon}>
            <MapPin size={21} color="#EA580C" />
          </View>
        </View>

        <View style={styles.searchRow}>
          <Search size={19} color="#98A2B3" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workshops..."
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <SlidersHorizontal size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.mapHeader}>
          <Text style={styles.sectionTitle}>Explore the map</Text>
          <View style={styles.sampleBadge}>
            <Text style={styles.sampleText}>SAMPLE MAP</Text>
          </View>
        </View>

        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 31.418,
              longitude: 73.079,
              latitudeDelta: 0.025,
              longitudeDelta: 0.025,
            }}
          >
            {filteredWorkshops.map(workshop => (
              <Marker
                key={workshop.id}
                coordinate={workshop.coordinate}
                onPress={() => setSelectedWorkshop(workshop)}
                pinColor={
                  selectedWorkshop?.id === workshop.id ? '#EA580C' : '#667085'
                }
              >
                <Callout onPress={() => openDetails(workshop)}>
                  <View style={styles.callout}>
                    <Text style={styles.calloutTitle}>{workshop.name}</Text>
                    <Text style={styles.calloutText}>{workshop.type}</Text>
                    <Text style={styles.calloutAction}>View details</Text>
                  </View>
                </Callout>
              </Marker>
            ))}
          </MapView>

          <View style={styles.mapLegend}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>
              {filteredWorkshops.length} workshops
            </Text>
          </View>
        </View>

        <View style={styles.listHeader}>
          <View>
            <Text style={styles.sectionTitle}>Workshops near you</Text>
            <Text style={styles.listSubtitle}>
              Sample listings · distances are illustrative
            </Text>
          </View>
          <Text style={styles.count}>{filteredWorkshops.length} found</Text>
        </View>

        {filteredWorkshops.map(workshop => {
          const isSelected = selectedWorkshop?.id === workshop.id;

          return (
            <TouchableOpacity
              key={workshop.id}
              style={[styles.workshopCard, isSelected && styles.selectedCard]}
              activeOpacity={0.85}
              onPress={() => setSelectedWorkshop(workshop)}
            >
              <View style={styles.workshopIcon}>
                <Wrench size={21} color="#EA580C" />
              </View>

              <View style={styles.workshopInfo}>
                <Text style={styles.workshopName}>{workshop.name}</Text>
                <Text style={styles.workshopType}>{workshop.type}</Text>

                <View style={styles.metaRow}>
                  <Star size={13} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.rating}>{workshop.rating}</Text>
                  <Text style={styles.dot}>·</Text>
                  <Navigation size={12} color="#98A2B3" />
                  <Text style={styles.metaText}>{workshop.distance}</Text>
                </View>

                <View style={styles.statusRow}>
                  <Clock
                    size={13}
                    color={workshop.open ? '#15803D' : '#DC2626'}
                  />
                  <Text
                    style={[
                      styles.statusText,
                      { color: workshop.open ? '#15803D' : '#DC2626' },
                    ]}
                  >
                    {workshop.open ? 'Open now' : 'Closed'}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.detailsButton}
                onPress={() => openDetails(workshop)}
                activeOpacity={0.85}
              >
                <Text style={styles.detailsText}>View</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}

        {filteredWorkshops.length === 0 && (
          <View style={styles.emptyState}>
            <Search size={26} color="#98A2B3" />
            <Text style={styles.emptyTitle}>No workshops found</Text>
            <Text style={styles.emptyText}>
              Try searching with a different name.
            </Text>
          </View>
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default NearbyWorkshops;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: '#667085',
    marginTop: 4,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: {
    marginHorizontal: 20,
    marginBottom: 22,
    height: 54,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    paddingLeft: 14,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    color: '#101828',
    fontSize: 14,
    paddingHorizontal: 10,
  },
  filterButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapHeader: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#101828',
  },
  sampleBadge: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  sampleText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EA580C',
    letterSpacing: 0.5,
  },
  mapContainer: {
    height: 250,
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    overflow: 'hidden',
    backgroundColor: '#F9FAFB',
  },
  map: {
    flex: 1,
  },
  mapLegend: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EA580C',
  },
  legendText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#344054',
  },
  callout: {
    width: 170,
    padding: 4,
  },
  calloutTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#101828',
  },
  calloutText: {
    fontSize: 11,
    color: '#667085',
    marginTop: 3,
  },
  calloutAction: {
    fontSize: 12,
    color: '#EA580C',
    fontWeight: '700',
    marginTop: 6,
  },
  listHeader: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listSubtitle: {
    fontSize: 12,
    color: '#98A2B3',
    marginTop: 3,
  },
  count: {
    fontSize: 12,
    color: '#EA580C',
    fontWeight: '700',
  },
  workshopCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selectedCard: {
    borderColor: '#EA580C',
    backgroundColor: '#FFF7ED',
  },
  workshopIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workshopInfo: {
    flex: 1,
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: '#344054',
  },
  dot: {
    color: '#98A2B3',
  },
  metaText: {
    fontSize: 12,
    color: '#667085',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailsButton: {
    backgroundColor: '#EA580C',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  detailsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyState: {
    marginHorizontal: 20,
    padding: 28,
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#F9FAFB',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
    marginTop: 10,
  },
  emptyText: {
    fontSize: 12,
    color: '#667085',
    marginTop: 4,
  },
  bottomSpace: {
    height: 24,
  },
});
