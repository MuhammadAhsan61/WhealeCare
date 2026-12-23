import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Wrench,
  CalendarCheck,
  Clock,
  CheckCircle,
  Star,
  MapPin,
  ChevronRight,
  TrendingUp,
  Settings,
  Bell,
} from 'lucide-react-native';

const stats = [
  {
    label: 'Total Requests',
    value: '24',
    icon: CalendarCheck,
    color: '#EA580C',
    bg: '#FFF7ED',
    border: '#FFEDD5',
  },
  {
    label: 'Pending Jobs',
    value: '08',
    icon: Clock,
    color: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  {
    label: 'Completed',
    value: '16',
    icon: CheckCircle,
    color: '#15803D',
    bg: '#F0FDF4',
    border: '#BBF7D0',
  },
  {
    label: 'Rating',
    value: '4.8',
    icon: Star,
    color: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
];

const requests = [
  {
    id: 'BD-1024',
    customer: 'Ali Ahmed',
    vehicle: 'Honda Civic',
    service: 'Engine Repair',
    time: '10:30 AM',
    status: 'Pending',
  },
  {
    id: 'BD-1023',
    customer: 'Usman Tariq',
    vehicle: 'Honda CD 70',
    service: 'Oil Change',
    time: '11:45 AM',
    status: 'Accepted',
  },
  {
    id: 'BD-1022',
    customer: 'Hamza Khan',
    vehicle: 'Toyota Corolla',
    service: 'Brake Service',
    time: 'Yesterday',
    status: 'Completed',
  },
];

const OwnerDashboard = ({ navigation }) => {
  const goToWorkshop = () => navigation?.navigate('ManageWorkshop');
  const goToProfile = () => navigation?.navigate('OwnerProfile');
  const goToRequests = () => {
    // Replace this with your bookings/requests screen when you add it.
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View style={styles.brandIcon}>
          <Wrench size={20} color="#FFFFFF" />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.greeting}>WORKSHOP OWNER</Text>
          <Text style={styles.headerTitle}>My Dashboard</Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={goToProfile}
          activeOpacity={0.7}
        >
          <Settings size={20} color="#101828" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeContent}>
            <Text style={styles.welcomeSmall}>WELCOME BACK</Text>
            <Text style={styles.welcomeTitle}>City Auto Garage</Text>
            <View style={styles.locationRow}>
              <MapPin size={14} color="#FFEDD5" />
              <Text style={styles.locationText}>Samanabad, Faisalabad</Text>
            </View>
            <View style={styles.approvedBadge}>
              <CheckCircle size={13} color="#FFFFFF" />
              <Text style={styles.approvedText}>Workshop Approved</Text>
            </View>
          </View>

          <View style={styles.welcomeIcon}>
            <Wrench size={34} color="#FFFFFF" strokeWidth={1.6} />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Business Overview</Text>
            <Text style={styles.sectionSubtitle}>Your workshop at a glance</Text>
          </View>
          <TrendingUp size={20} color="#EA580C" />
        </View>

        <View style={styles.statsGrid}>
          {stats.map(item => {
            const Icon = item.icon;

            return (
              <View key={item.label} style={styles.statCard}>
                <View
                  style={[
                    styles.statIcon,
                    { backgroundColor: item.bg, borderColor: item.border },
                  ]}
                >
                  <Icon size={19} color={item.color} />
                </View>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statLabel}>{item.label}</Text>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.workshopCard}
          onPress={goToWorkshop}
          activeOpacity={0.85}
        >
          <View style={styles.workshopCardIcon}>
            <Wrench size={20} color="#EA580C" />
          </View>

          <View style={styles.workshopCardContent}>
            <Text style={styles.workshopCardTitle}>Manage Your Workshop</Text>
            <Text style={styles.workshopCardSubtitle}>
              Update services, contact details and working hours.
            </Text>
          </View>

          <ChevronRight size={20} color="#98A2B3" />
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Recent Requests</Text>
            <Text style={styles.sectionSubtitle}>
              Latest customer service requests
            </Text>
          </View>

          <TouchableOpacity style={styles.viewAll} onPress={goToRequests}>
            <Text style={styles.viewAllText}>View all</Text>
            <ChevronRight size={15} color="#EA580C" />
          </TouchableOpacity>
        </View>

        {requests.map(request => {
          const isPending = request.status === 'Pending';
          const isAccepted = request.status === 'Accepted';

          return (
            <TouchableOpacity
              key={request.id}
              style={styles.requestCard}
              onPress={goToRequests}
              activeOpacity={0.85}
            >
              <View style={styles.requestTop}>
                <View style={styles.customerAvatar}>
                  <Text style={styles.avatarText}>
                    {request.customer
                      .split(' ')
                      .map(word => word[0])
                      .join('')
                      .slice(0, 2)}
                  </Text>
                </View>

                <View style={styles.requestInfo}>
                  <Text style={styles.customerName}>{request.customer}</Text>
                  <Text style={styles.vehicleText}>{request.vehicle}</Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    isPending
                      ? styles.pendingStatus
                      : isAccepted
                        ? styles.acceptedStatus
                        : styles.completedStatus,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isPending && styles.pendingText,
                      isAccepted && styles.acceptedText,
                      !isPending && !isAccepted && styles.completedText,
                    ]}
                  >
                    {request.status}
                  </Text>
                </View>
              </View>

              <View style={styles.requestDivider} />

              <View style={styles.requestBottom}>
                <View>
                  <Text style={styles.serviceLabel}>SERVICE</Text>
                  <Text style={styles.serviceValue}>{request.service}</Text>
                </View>
                <View style={styles.requestTime}>
                  <Clock size={14} color="#98A2B3" />
                  <Text style={styles.timeText}>{request.time}</Text>
                </View>
              </View>

              <Text style={styles.requestId}>Request ID: {request.id}</Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Bell size={18} color="#EA580C" />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Stay on top of requests</Text>
            <Text style={styles.tipDescription}>
              Review new customer requests regularly and keep your workshop
              information up to date.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OwnerDashboard;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  greeting: {
    fontSize: 10,
    letterSpacing: 1.1,
    fontWeight: '700',
    color: '#667085',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#101828',
    marginTop: 2,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  content: {
    padding: 20,
    paddingBottom: 28,
  },
  welcomeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EA580C',
    borderRadius: 16,
    padding: 20,
  },
  welcomeContent: {
    flex: 1,
  },
  welcomeSmall: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFEDD5',
    letterSpacing: 1.2,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  locationText: {
    fontSize: 13,
    color: '#FFEDD5',
    flexShrink: 1,
  },
  approvedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 14,
  },
  approvedText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  welcomeIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#101828',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    minWidth: 125,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#101828',
    marginTop: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  workshopCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    marginTop: 20,
  },
  workshopCardIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workshopCardContent: {
    flex: 1,
  },
  workshopCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  workshopCardSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: '#667085',
    marginTop: 3,
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAllText: {
    color: '#EA580C',
    fontSize: 13,
    fontWeight: '700',
  },
  requestCard: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    marginBottom: 12,
  },
  requestTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  customerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#EA580C',
    fontSize: 13,
    fontWeight: '800',
  },
  requestInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  vehicleText: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  pendingStatus: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  acceptedStatus: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FFEDD5',
  },
  completedStatus: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  pendingText: {
    color: '#B45309',
  },
  acceptedText: {
    color: '#EA580C',
  },
  completedText: {
    color: '#15803D',
  },
  requestDivider: {
    height: 1,
    backgroundColor: '#E4E7EC',
    marginVertical: 12,
  },
  requestBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  serviceLabel: {
    fontSize: 10,
    letterSpacing: 0.7,
    color: '#98A2B3',
    fontWeight: '700',
  },
  serviceValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#344054',
    marginTop: 3,
  },
  requestTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  timeText: {
    fontSize: 12,
    color: '#667085',
  },
  requestId: {
    fontSize: 11,
    color: '#98A2B3',
    marginTop: 10,
  },
  tipCard: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    borderRadius: 14,
    marginTop: 10,
  },
  tipIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#101828',
  },
  tipDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: '#667085',
    marginTop: 4,
  },
});
