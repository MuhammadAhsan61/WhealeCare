import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Users,
  Wrench,
  ClipboardList,
  TrendingUp,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Store,
  UserRound,
  ArrowUpRight,
} from 'lucide-react-native';

const stats = [
  {
    title: 'Total Users',
    value: '1,248',
    change: '+12%',
    icon: Users,
    color: '#EA580C',
    bg: '#FFF7ED',
    border: '#FFEDD5',
  },
  {
    title: 'Workshops',
    value: '186',
    change: '+8%',
    icon: Wrench,
    color: '#C2410C',
    bg: '#FFF7ED',
    border: '#FFEDD5',
  },
  {
    title: 'Pending Reviews',
    value: '12',
    change: 'Needs review',
    icon: ClipboardList,
    color: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  {
    title: 'Active Listings',
    value: '174',
    change: '93.5% active',
    icon: TrendingUp,
    color: '#15803D',
    bg: '#F0FDF4',
    border: '#BBF7D0',
  },
];

const activities = [
  {
    id: '1',
    title: 'New workshop registered',
    description: 'City Auto Garage submitted a listing',
    time: '10 minutes ago',
    icon: Store,
    color: '#EA580C',
    bg: '#FFF7ED',
    border: '#FFEDD5',
  },
  {
    id: '2',
    title: 'New customer joined',
    description: 'A new customer created an account',
    time: '35 minutes ago',
    icon: UserRound,
    color: '#C2410C',
    bg: '#FFF7ED',
    border: '#FFEDD5',
  },
  {
    id: '3',
    title: 'Workshop awaiting approval',
    description: 'Fast Bike Repair needs review',
    time: '1 hour ago',
    icon: AlertCircle,
    color: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
];

const ActionCard = ({ icon: Icon, title, subtitle, onPress }) => (
  <TouchableOpacity
    style={styles.actionCard}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <View style={styles.actionIcon}>
      <Icon size={20} color="#EA580C" />
    </View>
    <Text style={styles.actionTitle}>{title}</Text>
    <Text style={styles.actionSubtitle}>{subtitle}</Text>
    <View style={styles.actionArrow}>
      <ArrowUpRight size={17} color="#EA580C" />
    </View>
  </TouchableOpacity>
);

const AdminDashboard = ({ navigation }) => {
  const goTo = screen => navigation.navigate(screen);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandIcon}>
            <Wrench size={20} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.brandName}>My Be Drive</Text>
            <Text style={styles.brandCaption}>ADMIN PANEL</Text>
          </View>
        </View>

        <View style={styles.adminBadge}>
          <ShieldCheck size={18} color="#EA580C" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Dashboard overview</Text>
          <Text style={styles.welcomeTitle}>Welcome, Admin</Text>
          <Text style={styles.welcomeSubtitle}>
            Here's what's happening with your platform.
          </Text>

          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Live overview</Text>
          </View>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <ClipboardList size={22} color="#FFFFFF" />
          </View>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>12 workshops need review</Text>
            <Text style={styles.bannerSubtitle}>
              Review new listings before they go live.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.bannerButton}
            onPress={() => goTo('ManageWorkshops')}
            activeOpacity={0.8}
          >
            <ChevronRight size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Platform statistics</Text>
          <Text style={styles.sectionCaption}>SAMPLE DATA</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map(item => {
            const Icon = item.icon;

            return (
              <View style={styles.statCard} key={item.title}>
                <View style={styles.statTop}>
                  <View
                    style={[
                      styles.statIcon,
                      { backgroundColor: item.bg, borderColor: item.border },
                    ]}
                  >
                    <Icon size={19} color={item.color} />
                  </View>
                  <ArrowUpRight size={16} color="#98A2B3" />
                </View>

                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statTitle}>{item.title}</Text>
                <Text
                  style={[
                    styles.statChange,
                    item.title === 'Pending Reviews' && styles.pendingChange,
                  ]}
                >
                  {item.change}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick management</Text>
        </View>

        <View style={styles.actionsGrid}>
          <ActionCard
            icon={Users}
            title="Manage Users"
            subtitle="View and manage accounts"
            onPress={() => goTo('ManageUsers')}
          />
          <ActionCard
            icon={Wrench}
            title="Manage Workshops"
            subtitle="Review and manage listings"
            onPress={() => goTo('ManageWorkshops')}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Approval queue</Text>
          <TouchableOpacity
            style={styles.viewAll}
            onPress={() => goTo('ManageWorkshops')}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <ChevronRight size={15} color="#EA580C" />
          </TouchableOpacity>
        </View>

        <View style={styles.approvalCard}>
          <View style={styles.approvalIcon}>
            <Store size={20} color="#D97706" />
          </View>

          <View style={styles.approvalInfo}>
            <Text style={styles.approvalTitle}>Fast Bike Repair</Text>
            <Text style={styles.approvalSubtitle}>
              Motorcycle workshop · Sample listing
            </Text>
            <View style={styles.pendingBadge}>
              <Clock size={12} color="#B45309" />
              <Text style={styles.pendingText}>Pending approval</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.reviewButton}
            onPress={() => goTo('ManageWorkshops')}
            activeOpacity={0.85}
          >
            <Text style={styles.reviewButtonText}>Review</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <TouchableOpacity onPress={() => goTo('ManageUsers')}>
            <Text style={styles.viewAllText}>View users</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.activityCard}>
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <View key={activity.id}>
                <View style={styles.activityItem}>
                  <View
                    style={[
                      styles.activityIcon,
                      {
                        backgroundColor: activity.bg,
                        borderColor: activity.border,
                      },
                    ]}
                  >
                    <Icon size={18} color={activity.color} />
                  </View>

                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityDescription}>
                      {activity.description}
                    </Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>

                  {index === 0 && <View style={styles.newDot} />}
                </View>

                {index !== activities.length - 1 && (
                  <View style={styles.activityDivider} />
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.platformCard}>
          <View style={styles.platformIcon}>
            <CheckCircle2 size={20} color="#15803D" />
          </View>
          <View style={styles.platformInfo}>
            <Text style={styles.platformTitle}>Platform status</Text>
            <Text style={styles.platformSubtitle}>
              Dashboard interface is ready
            </Text>
          </View>
          <View style={styles.healthyBadge}>
            <Text style={styles.healthyText}>Demo</Text>
          </View>
        </View>

        <Text style={styles.footer}>MY BE DRIVE · ADMINISTRATION</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#101828',
  },
  brandCaption: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#667085',
    marginTop: 2,
  },
  adminBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 28,
  },
  welcomeSection: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EA580C',
    marginBottom: 6,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#667085',
    marginTop: 6,
    lineHeight: 20,
  },
  onlineBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#16A34A',
  },
  onlineText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  banner: {
    marginBottom: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerSubtitle: {
    fontSize: 12,
    color: '#FFEDD5',
    marginTop: 3,
    lineHeight: 17,
  },
  bannerButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  sectionCaption: {
    fontSize: 10,
    fontWeight: '700',
    color: '#98A2B3',
    letterSpacing: 0.8,
  },
  statsGrid: {
    marginBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    minWidth: 130,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    padding: 14,
  },
  statTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  },
  statTitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  statChange: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
    marginTop: 8,
  },
  pendingChange: {
    color: '#D97706',
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#FFFFFF',
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  actionSubtitle: {
    fontSize: 12,
    lineHeight: 17,
    color: '#667085',
    marginTop: 4,
  },
  actionArrow: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EA580C',
  },
  approvalCard: {
    marginBottom: 24,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  approvalIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  approvalInfo: {
    flex: 1,
  },
  approvalTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  approvalSubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 3,
  },
  pendingBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
  },
  pendingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#B45309',
  },
  reviewButton: {
    backgroundColor: '#EA580C',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  reviewButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  activityCard: {
    marginBottom: 20,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    gap: 12,
  },
  activityIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#101828',
  },
  activityDescription: {
    fontSize: 12,
    color: '#667085',
    lineHeight: 17,
    marginTop: 3,
  },
  activityTime: {
    fontSize: 11,
    color: '#98A2B3',
    marginTop: 4,
  },
  activityDivider: {
    height: 1,
    backgroundColor: '#E4E7EC',
  },
  newDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EA580C',
    marginTop: 6,
  },
  platformCard: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  platformIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  platformInfo: {
    flex: 1,
  },
  platformTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#101828',
  },
  platformSubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  healthyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  healthyText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#344054',
  },
  footer: {
    textAlign: 'center',
    marginTop: 22,
    fontSize: 11,
    fontWeight: '600',
    color: '#98A2B3',
    letterSpacing: 1,
  },
});
