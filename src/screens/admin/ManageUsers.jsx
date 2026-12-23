import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search,
  Users,
  ShieldCheck,
  UserRound,
  Wrench,
  MoreVertical,
  Mail,
  Phone,
  UserCheck,
  UserX,
  X,
  SlidersHorizontal,
} from 'lucide-react-native';

const initialUsers = [
  {
    id: '1',
    name: 'Ali Hassan',
    email: 'ali@example.com',
    phone: '+92 300 1112233',
    role: 'Customer',
    status: 'Active',
    joined: 'Oct 08, 2026',
  },
  {
    id: '2',
    name: 'Usman Ahmed',
    email: 'usman@example.com',
    phone: '+92 301 2223344',
    role: 'Workshop Owner',
    status: 'Active',
    joined: 'Oct 07, 2026',
  },
  {
    id: '3',
    name: 'Hamza Tariq',
    email: 'hamza@example.com',
    phone: '+92 302 3334455',
    role: 'Customer',
    status: 'Suspended',
    joined: 'Oct 05, 2026',
  },
  {
    id: '4',
    name: 'Bilal Ahmad',
    email: 'bilal@example.com',
    phone: '+92 303 4445566',
    role: 'Workshop Owner',
    status: 'Active',
    joined: 'Oct 03, 2026',
  },
  {
    id: '5',
    name: 'Zain Malik',
    email: 'zain@example.com',
    phone: '+92 304 5556677',
    role: 'Customer',
    status: 'Active',
    joined: 'Oct 01, 2026',
  },
];

const filters = ['All', 'Customer', 'Workshop Owner', 'Suspended'];

const getInitials = name =>
  name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const UserCard = ({ user, onSelect, onToggleStatus }) => {
  const RoleIcon = user.role === 'Workshop Owner' ? Wrench : UserRound;
  const isActive = user.status === 'Active';

  return (
    <TouchableOpacity
      style={styles.userCard}
      activeOpacity={0.85}
      onPress={() => onSelect(user)}
    >
      <View style={styles.userTop}>
        <View style={styles.userIdentity}>
          <View
            style={[
              styles.avatar,
              user.role === 'Workshop Owner' && styles.ownerAvatar,
            ]}
          >
            <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
          </View>

          <View style={styles.userMain}>
            <Text style={styles.userName} numberOfLines={1}>
              {user.name}
            </Text>
            <Text style={styles.userEmail} numberOfLines={1}>
              {user.email}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.moreButton}
          onPress={() => onSelect(user)}
        >
          <MoreVertical size={19} color="#667085" />
        </TouchableOpacity>
      </View>

      <View style={styles.userMeta}>
        <View style={styles.roleBadge}>
          <RoleIcon size={13} color="#EA580C" />
          <Text style={styles.roleText}>{user.role}</Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            isActive ? styles.activeBadge : styles.suspendedBadge,
          ]}
        >
          <View
            style={[
              styles.statusDot,
              isActive ? styles.activeDot : styles.suspendedDot,
            ]}
          />
          <Text
            style={[
              styles.statusText,
              isActive ? styles.activeText : styles.suspendedText,
            ]}
          >
            {user.status}
          </Text>
        </View>
      </View>

      <View style={styles.cardDivider} />

      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.joinedLabel}>JOINED</Text>
          <Text style={styles.joinedDate}>{user.joined}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.actionButton,
            isActive ? styles.suspendButton : styles.activateButton,
          ]}
          onPress={() => onToggleStatus(user)}
        >
          {isActive ? (
            <UserX size={15} color="#DC2626" />
          ) : (
            <UserCheck size={15} color="#15803D" />
          )}
          <Text
            style={[
              styles.actionButtonText,
              isActive ? styles.suspendButtonText : styles.activateButtonText,
            ]}
          >
            {isActive ? 'Suspend' : 'Activate'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const ManageUsers = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const query = search.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.includes(search);

      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Suspended'
          ? user.status === 'Suspended'
          : user.role === activeFilter);

      return matchesSearch && matchesFilter;
    });
  }, [users, search, activeFilter]);

  const activeCount = users.filter(user => user.status === 'Active').length;
  const suspendedCount = users.filter(
    user => user.status === 'Suspended',
  ).length;

  const toggleStatus = user => {
    const nextStatus = user.status === 'Active' ? 'Suspended' : 'Active';

    Alert.alert(
      `${nextStatus} account`,
      `Are you sure you want to ${nextStatus.toLowerCase()} ${user.name}'s account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          style: nextStatus === 'Suspended' ? 'destructive' : 'default',
          onPress: () => {
            setUsers(current =>
              current.map(item =>
                item.id === user.id ? { ...item, status: nextStatus } : item,
              ),
            );
            setSelectedUser(null);
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Manage Users</Text>
          <Text style={styles.subtitle}>
            Manage customer and workshop accounts
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Users size={20} color="#EA580C" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={styles.summaryLabel}>Total</Text>
              <Users size={16} color="#EA580C" />
            </View>
            <Text style={styles.summaryValue}>{users.length}</Text>
            <Text style={styles.summaryCaption}>Accounts</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={styles.summaryLabel}>Active</Text>
              <ShieldCheck size={16} color="#15803D" />
            </View>
            <Text style={styles.summaryValue}>{activeCount}</Text>
            <Text style={styles.summaryCaption}>Active</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={styles.summaryLabel}>Suspended</Text>
              <UserX size={16} color="#DC2626" />
            </View>
            <Text style={styles.summaryValue}>{suspendedCount}</Text>
            <Text style={styles.summaryCaption}>Restricted</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Search size={18} color="#98A2B3" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search name, email or phone..."
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <X size={18} color="#667085" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterHeader}>
          <View style={styles.filterTitleRow}>
            <SlidersHorizontal size={15} color="#344054" />
            <Text style={styles.filterTitle}>Filter by</Text>
          </View>
          <Text style={styles.resultCount}>{filteredUsers.length} results</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {filters.map(filter => {
            const active = activeFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[styles.filterChip, active && styles.activeFilterChip]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    active && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Registered accounts</Text>
          <Text style={styles.sampleLabel}>SAMPLE DATA</Text>
        </View>

        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onSelect={setSelectedUser}
              onToggleStatus={toggleStatus}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Users size={26} color="#98A2B3" />
            </View>
            <Text style={styles.emptyTitle}>No users found</Text>
            <Text style={styles.emptySubtitle}>
              Try another search or change the selected filter.
            </Text>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                setSearch('');
                setActiveFilter('All');
              }}
            >
              <Text style={styles.clearButtonText}>Clear filters</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.footer}>MY BE DRIVE · USER MANAGEMENT</Text>
      </ScrollView>

      {selectedUser && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setSelectedUser(null)}
          />

          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>User details</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedUser(null)}
              >
                <X size={19} color="#344054" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalProfile}>
              <View style={styles.modalAvatar}>
                <Text style={styles.modalAvatarText}>
                  {getInitials(selectedUser.name)}
                </Text>
              </View>
              <Text style={styles.modalName}>{selectedUser.name}</Text>
              <Text style={styles.modalRole}>{selectedUser.role}</Text>
            </View>

            <View style={styles.detailRow}>
              <Mail size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Email</Text>
                <Text style={styles.detailValue}>{selectedUser.email}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Phone size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Phone</Text>
                <Text style={styles.detailValue}>{selectedUser.phone}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <ShieldCheck size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Account status</Text>
                <Text style={styles.detailValue}>{selectedUser.status}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.modalAction,
                selectedUser.status === 'Active'
                  ? styles.modalSuspend
                  : styles.modalActivate,
              ]}
              onPress={() => toggleStatus(selectedUser)}
              activeOpacity={0.85}
            >
              {selectedUser.status === 'Active' ? (
                <UserX size={18} color="#FFFFFF" />
              ) : (
                <UserCheck size={18} color="#FFFFFF" />
              )}
              <Text style={styles.modalActionText}>
                {selectedUser.status === 'Active'
                  ? 'Suspend account'
                  : 'Activate account'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default ManageUsers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 28,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#667085',
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
    marginTop: 10,
  },
  summaryCaption: {
    fontSize: 10,
    color: '#98A2B3',
    marginTop: 2,
  },
  searchBox: {
    marginHorizontal: 20,
    height: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#101828',
    paddingVertical: 0,
  },
  filterHeader: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  filterTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#344054',
  },
  resultCount: {
    fontSize: 12,
    color: '#667085',
  },
  filters: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  activeFilterChip: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#344054',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  listHeader: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  sampleLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EA580C',
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  userCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  userTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownerAvatar: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E4E7EC',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#EA580C',
  },
  userMain: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  userEmail: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  moreButton: {
    padding: 6,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 14,
    flexWrap: 'wrap',
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  activeBadge: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  suspendedBadge: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    backgroundColor: '#16A34A',
  },
  suspendedDot: {
    backgroundColor: '#DC2626',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeText: {
    color: '#15803D',
  },
  suspendedText: {
    color: '#DC2626',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E4E7EC',
    marginVertical: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  joinedLabel: {
    fontSize: 10,
    color: '#98A2B3',
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  joinedDate: {
    fontSize: 12,
    color: '#344054',
    marginTop: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  suspendButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  activateButton: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  suspendButtonText: {
    color: '#DC2626',
  },
  activateButtonText: {
    color: '#15803D',
  },
  emptyState: {
    marginHorizontal: 20,
    padding: 28,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#667085',
    marginTop: 4,
  },
  clearButton: {
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EA580C',
  },
  footer: {
    marginTop: 16,
    textAlign: 'center',
    color: '#98A2B3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16, 24, 40, 0.4)',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 28,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#101828',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalProfile: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  modalAvatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalAvatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#EA580C',
  },
  modalName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#101828',
    marginTop: 10,
  },
  modalRole: {
    fontSize: 13,
    color: '#667085',
    marginTop: 3,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#98A2B3',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
    marginTop: 2,
  },
  modalAction: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
  },
  modalSuspend: {
    backgroundColor: '#DC2626',
  },
  modalActivate: {
    backgroundColor: '#16A34A',
  },
  modalActionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
