import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CarFront,
  MapPin,
  Heart,
  Clock3,
  ShieldCheck,
  ChevronRight,
  Settings,
  HelpCircle,
  LogOut,
  Pencil,
  Mail,
  Phone,
} from 'lucide-react-native';

const MenuItem = ({ icon: Icon, title, subtitle, onPress, danger }) => (
  <TouchableOpacity
    style={styles.menuItem}
    activeOpacity={0.7}
    onPress={
      onPress ||
      (() => Alert.alert(title, 'This feature will be available soon.'))
    }
  >
    <View style={[styles.menuIcon, danger && styles.dangerIcon]}>
      <Icon size={19} color={danger ? '#DC2626' : '#EA580C'} />
    </View>

    <View style={styles.menuContent}>
      <Text style={[styles.menuTitle, danger && styles.dangerText]}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.menuSubtitle}>{subtitle}</Text> : null}
    </View>

    <ChevronRight size={18} color="#98A2B3" />
  </TouchableOpacity>
);

const Profile = ({ navigation }) => {
  // Replace these sample details with your authenticated user's data.
  const user = {
    name: 'Muhammad Ahsan',
    email: 'ahsan@example.com',
    phone: '+92 300 1234567',
    initials: 'MA',
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () =>
          navigation.getParent()?.reset({
            index: 0,
            routes: [{ name: 'Welcome' }],
          }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() =>
            Alert.alert('Settings', 'Settings will be available soon.')
          }
          activeOpacity={0.7}
        >
          <Settings size={20} color="#101828" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.initials}</Text>
            <View style={styles.verifiedBadge}>
              <ShieldCheck size={13} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userRole}>My Be Drive Customer</Text>

          <View style={styles.contactList}>
            <View style={styles.contactItem}>
              <Mail size={15} color="#667085" />
              <Text style={styles.contactText}>{user.email}</Text>
            </View>

            <View style={styles.contactItem}>
              <Phone size={15} color="#667085" />
              <Text style={styles.contactText}>{user.phone}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              Alert.alert(
                'Edit Profile',
                'Connect this button to your edit profile screen.',
              )
            }
            activeOpacity={0.85}
          >
            <Pencil size={15} color="#FFFFFF" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Clock3 size={19} color="#EA580C" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Heart size={19} color="#EA580C" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <CarFront size={19} color="#EA580C" />
            </View>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Vehicles</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>My account</Text>

        <View style={styles.menuCard}>
          <MenuItem
            icon={CarFront}
            title="My Vehicles"
            subtitle="Manage your vehicles"
          />
          <View style={styles.separator} />

          <MenuItem
            icon={Heart}
            title="Favorite Workshops"
            subtitle="Your saved workshops"
          />
          <View style={styles.separator} />

          <MenuItem
            icon={Clock3}
            title="Booking History"
            subtitle="View your past bookings"
          />
          <View style={styles.separator} />

          <MenuItem
            icon={MapPin}
            title="Saved Addresses"
            subtitle="Manage your locations"
          />
        </View>

        <Text style={styles.sectionTitle}>Support & security</Text>

        <View style={styles.menuCard}>
          <MenuItem icon={ShieldCheck} title="Privacy & Security" />
          <View style={styles.separator} />

          <MenuItem
            icon={HelpCircle}
            title="Help & Support"
            subtitle="Get assistance with your account"
          />
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <LogOut size={18} color="#DC2626" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>MY BE DRIVE · KEEP MOVING</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.4,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 28,
  },
  profileCard: {
    padding: 22,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    marginBottom: 16,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#EA580C',
  },
  verifiedBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#101828',
    textAlign: 'center',
  },
  userRole: {
    marginTop: 4,
    fontSize: 13,
    color: '#667085',
  },
  contactList: {
    width: '100%',
    marginTop: 18,
    gap: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  contactText: {
    fontSize: 13,
    color: '#344054',
  },
  editButton: {
    marginTop: 20,
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    alignItems: 'center',
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#101828',
  },
  statLabel: {
    fontSize: 11,
    color: '#667085',
    marginTop: 3,
  },
  sectionTitle: {
    marginBottom: 10,
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
  },
  menuCard: {
    marginBottom: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    paddingHorizontal: 14,
  },
  menuItem: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerIcon: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  dangerText: {
    color: '#DC2626',
  },
  separator: {
    height: 1,
    backgroundColor: '#E4E7EC',
  },
  logoutButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },
  footer: {
    marginTop: 22,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
    color: '#98A2B3',
    letterSpacing: 1,
  },
});
