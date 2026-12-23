import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  UserRound,
  MapPin,
  Phone,
  Mail,
  Building2,
  ShieldCheck,
  ChevronRight,
  Pencil,
  LogOut,
  Settings,
  CircleHelp,
  FileText,
  Star,
} from 'lucide-react-native';

const ProfileItem = ({
  icon: Icon,
  title,
  subtitle,
  onPress,
  danger = false,
}) => (
  <TouchableOpacity
    style={styles.menuItem}
    activeOpacity={0.75}
    onPress={onPress}
  >
    <View style={[styles.menuIcon, danger && styles.dangerIcon]}>
      <Icon size={19} color={danger ? '#DC2626' : '#EA580C'} />
    </View>

    <View style={styles.menuText}>
      <Text style={[styles.menuTitle, danger && styles.dangerText]}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.menuSubtitle}>{subtitle}</Text> : null}
    </View>

    <ChevronRight size={18} color="#98A2B3" />
  </TouchableOpacity>
);

const InfoRow = ({ icon: Icon, label, value, last = false }) => (
  <View style={[styles.infoRow, last && styles.infoRowLast]}>
    <View style={styles.infoIcon}>
      <Icon size={18} color="#EA580C" />
    </View>

    <View style={styles.infoText}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const OwnerProfile = ({ navigation }) => {
  const [owner] = useState({
    name: 'Muhammad Ahsan',
    email: 'ahsan@example.com',
    phone: '+92 300 1234567',
    workshop: 'City Auto Garage',
    location: 'Samanabad, Faisalabad',
    role: 'Workshop Owner',
    rating: '4.8',
    reviews: 32,
  });

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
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
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() =>
            Alert.alert('Settings', 'Account settings will be available soon.')
          }
          activeOpacity={0.7}
        >
          <Settings size={20} color="#101828" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <UserRound size={36} color="#EA580C" />
          </View>

          <Text style={styles.ownerName}>{owner.name}</Text>
          <Text style={styles.ownerRole}>{owner.role}</Text>

          <View style={styles.verifiedBadge}>
            <ShieldCheck size={14} color="#15803D" />
            <Text style={styles.verifiedText}>Verified Owner</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              Alert.alert(
                'Edit Profile',
                'Profile editing will be connected to the backend soon.',
              )
            }
            activeOpacity={0.85}
          >
            <Pencil size={15} color="#FFFFFF" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.ratingCard}>
          <View style={styles.ratingBlock}>
            <Star size={20} color="#F59E0B" fill="#F59E0B" />
            <Text style={styles.ratingValue}>{owner.rating}</Text>
            <Text style={styles.ratingLabel}>Workshop Rating</Text>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.ratingBlock}>
            <Text style={styles.ratingValue}>{owner.reviews}</Text>
            <Text style={styles.ratingLabel}>Customer Reviews</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        <View style={styles.infoCard}>
          <InfoRow icon={Mail} label="Email Address" value={owner.email} />
          <InfoRow
            icon={Phone}
            label="Phone Number"
            value={owner.phone}
            last
          />
        </View>

        <Text style={styles.sectionTitle}>Workshop Information</Text>

        <View style={styles.infoCard}>
          <InfoRow
            icon={Building2}
            label="Workshop Name"
            value={owner.workshop}
          />
          <InfoRow
            icon={MapPin}
            label="Workshop Location"
            value={owner.location}
            last
          />
        </View>

        <Text style={styles.sectionTitle}>Account & Support</Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon={Building2}
            title="Manage Workshop"
            subtitle="Update your workshop details"
            onPress={() => navigation.navigate('ManageWorkshop')}
          />

          <View style={styles.separator} />

          <ProfileItem
            icon={ShieldCheck}
            title="Privacy & Security"
            subtitle="Manage your account security"
            onPress={() =>
              Alert.alert(
                'Privacy & Security',
                'Security settings will be available soon.',
              )
            }
          />

          <View style={styles.separator} />

          <ProfileItem
            icon={FileText}
            title="Terms & Conditions"
            onPress={() =>
              Alert.alert(
                'Terms & Conditions',
                'Terms and conditions will be available soon.',
              )
            }
          />

          <View style={styles.separator} />

          <ProfileItem
            icon={CircleHelp}
            title="Help & Support"
            subtitle="Get assistance with BeDrive"
            onPress={() =>
              Alert.alert(
                'Help & Support',
                'Support options will be available soon.',
              )
            }
          />

          <View style={styles.separator} />

          <ProfileItem
            icon={LogOut}
            title="Logout"
            subtitle="Sign out of your account"
            danger
            onPress={handleLogout}
          />
        </View>

        <Text style={styles.footer}>BEDRIVE · WORKSHOP OWNER</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OwnerProfile;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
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
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    padding: 20,
    paddingBottom: 28,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    alignItems: 'center',
    padding: 22,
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
  ownerName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#101828',
    textAlign: 'center',
  },
  ownerRole: {
    fontSize: 13,
    color: '#667085',
    marginTop: 4,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803D',
  },
  editButton: {
    marginTop: 18,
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
  ratingCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    paddingVertical: 18,
    marginTop: 16,
    marginBottom: 24,
  },
  ratingBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  ratingValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#101828',
  },
  ratingLabel: {
    fontSize: 12,
    color: '#667085',
    textAlign: 'center',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#E4E7EC',
    marginVertical: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 10,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    paddingHorizontal: 14,
    marginBottom: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#667085',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#101828',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    paddingHorizontal: 14,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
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
  menuText: {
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
  footer: {
    textAlign: 'center',
    color: '#98A2B3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 24,
  },
});
