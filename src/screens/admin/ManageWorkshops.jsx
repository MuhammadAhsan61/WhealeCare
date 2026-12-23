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
  Wrench,
  MapPin,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  X,
  ShieldCheck,
  Store,
  SlidersHorizontal,
} from 'lucide-react-native';

const initialWorkshops = [
  {
    id: '1',
    name: 'City Auto Garage',
    owner: 'Ali Hassan',
    category: 'Cars',
    address: 'D Ground, Faisalabad',
    phone: '+92 300 1112233',
    rating: '4.8',
    status: 'Pending',
    description: 'Car maintenance, engine diagnostics and oil changes.',
  },
  {
    id: '2',
    name: 'Fast Bike Repair',
    owner: 'Usman Ahmed',
    category: 'Motorcycles',
    address: 'Susan Road, Faisalabad',
    phone: '+92 301 2223344',
    rating: '4.6',
    status: 'Pending',
    description: 'Motorcycle repair, tuning and general maintenance.',
  },
  {
    id: '3',
    name: 'Pro Mechanics',
    owner: 'Bilal Ahmad',
    category: 'Cars',
    address: 'People Colony, Faisalabad',
    phone: '+92 303 4445566',
    rating: '4.7',
    status: 'Approved',
    description: 'General vehicle repairs and inspection services.',
  },
  {
    id: '4',
    name: 'Reliable Auto Works',
    owner: 'Hamza Tariq',
    category: 'Vans',
    address: 'Jaranwala Road, Faisalabad',
    phone: '+92 302 3334455',
    rating: '4.3',
    status: 'Suspended',
    description: 'Van repair and fleet maintenance.',
  },
  {
    id: '5',
    name: 'MotorCare Garage',
    owner: 'Zain Malik',
    category: 'Motorcycles',
    address: 'Kohinoor City, Faisalabad',
    phone: '+92 304 5556677',
    rating: '4.9',
    status: 'Approved',
    description: 'Motorcycle servicing and spare parts.',
  },
];

const filters = ['All', 'Pending', 'Approved', 'Rejected', 'Suspended'];

const getStatusStyle = status => {
  if (status === 'Approved') {
    return {
      badge: styles.approvedBadge,
      dot: styles.approvedDot,
      text: styles.approvedText,
    };
  }
  if (status === 'Pending') {
    return {
      badge: styles.pendingBadge,
      dot: styles.pendingDot,
      text: styles.pendingText,
    };
  }
  if (status === 'Rejected') {
    return {
      badge: styles.rejectedBadge,
      dot: styles.rejectedDot,
      text: styles.rejectedText,
    };
  }
  return {
    badge: styles.suspendedBadge,
    dot: styles.suspendedDot,
    text: styles.suspendedText,
  };
};

const WorkshopCard = ({ workshop, onSelect, onUpdateStatus }) => {
  const status = getStatusStyle(workshop.status);

  return (
    <TouchableOpacity
      style={styles.workshopCard}
      activeOpacity={0.85}
      onPress={() => onSelect(workshop)}
    >
      <View style={styles.cardTop}>
        <View style={styles.workshopIcon}>
          <Wrench size={20} color="#EA580C" />
        </View>

        <View style={styles.workshopMain}>
          <Text style={styles.workshopName} numberOfLines={1}>
            {workshop.name}
          </Text>
          <Text style={styles.ownerText}>Owner: {workshop.owner}</Text>
        </View>

        <ChevronRight size={18} color="#98A2B3" />
      </View>

      <View style={styles.categoryRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{workshop.category}</Text>
        </View>

        <View style={[styles.statusBadge, status.badge]}>
          <View style={[styles.statusDot, status.dot]} />
          <Text style={[styles.statusText, status.text]}>
            {workshop.status}
          </Text>
        </View>
      </View>

      <View style={styles.addressRow}>
        <MapPin size={14} color="#667085" />
        <Text style={styles.addressText} numberOfLines={1}>
          {workshop.address}
        </Text>
        <Star size={14} color="#F59E0B" fill="#F59E0B" />
        <Text style={styles.rating}>{workshop.rating}</Text>
      </View>

      <View style={styles.cardDivider} />

      {workshop.status === 'Pending' ? (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.rejectButton}
            onPress={() => onUpdateStatus(workshop, 'Rejected')}
          >
            <XCircle size={15} color="#DC2626" />
            <Text style={styles.rejectText}>Reject</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.approveButton}
            onPress={() => onUpdateStatus(workshop, 'Approved')}
          >
            <CheckCircle2 size={15} color="#FFFFFF" />
            <Text style={styles.approveText}>Approve</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.viewDetailsRow}>
          <Text style={styles.viewDetailsText}>View workshop details</Text>
          <ChevronRight size={16} color="#EA580C" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const ManageWorkshops = () => {
  const [workshops, setWorkshops] = useState(initialWorkshops);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  const filteredWorkshops = useMemo(() => {
    const query = search.toLowerCase();

    return workshops.filter(workshop => {
      const matchesSearch =
        workshop.name.toLowerCase().includes(query) ||
        workshop.owner.toLowerCase().includes(query) ||
        workshop.address.toLowerCase().includes(query) ||
        workshop.category.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === 'All' || workshop.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [workshops, search, activeFilter]);

  const countStatus = status =>
    workshops.filter(workshop => workshop.status === status).length;

  const updateStatus = (workshop, nextStatus) => {
    const isDanger = nextStatus === 'Rejected' || nextStatus === 'Suspended';

    Alert.alert(
      `${nextStatus} workshop`,
      `Are you sure you want to ${nextStatus.toLowerCase()} "${workshop.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          style: isDanger ? 'destructive' : 'default',
          onPress: () => {
            setWorkshops(current =>
              current.map(item =>
                item.id === workshop.id
                  ? { ...item, status: nextStatus }
                  : item,
              ),
            );
            setSelectedWorkshop(null);
          },
        },
      ],
    );
  };

  const pendingCount = countStatus('Pending');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Manage Workshops</Text>
          <Text style={styles.subtitle}>
            Review and manage workshop listings
          </Text>
        </View>
        <View style={styles.headerIcon}>
          <Store size={20} color="#EA580C" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.summaryRow}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total</Text>
            <Text style={styles.summaryValue}>{workshops.length}</Text>
            <Text style={styles.summaryCaption}>All listings</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Pending</Text>
            <Text style={[styles.summaryValue, styles.pendingValue]}>
              {pendingCount}
            </Text>
            <Text style={styles.summaryCaption}>Awaiting review</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Approved</Text>
            <Text style={[styles.summaryValue, styles.approvedValue]}>
              {countStatus('Approved')}
            </Text>
            <Text style={styles.summaryCaption}>Live listings</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Restricted</Text>
            <Text style={[styles.summaryValue, styles.dangerValue]}>
              {countStatus('Suspended') + countStatus('Rejected')}
            </Text>
            <Text style={styles.summaryCaption}>Not active</Text>
          </View>
        </ScrollView>

        {pendingCount > 0 && (
          <View style={styles.notice}>
            <View style={styles.noticeIcon}>
              <AlertCircle size={20} color="#D97706" />
            </View>
            <View style={styles.noticeContent}>
              <Text style={styles.noticeTitle}>Reviews required</Text>
              <Text style={styles.noticeSubtitle}>
                {pendingCount} workshop listings are waiting for approval.
              </Text>
            </View>
          </View>
        )}

        <View style={styles.searchBox}>
          <Search size={18} color="#98A2B3" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search name, owner, location..."
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
          />
          <SlidersHorizontal size={18} color="#667085" />
        </View>

        <View style={styles.filterHeader}>
          <Text style={styles.filterTitle}>Workshop status</Text>
          <Text style={styles.resultCount}>
            {filteredWorkshops.length} results
          </Text>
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
                    styles.filterText,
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
          <Text style={styles.listTitle}>Workshop listings</Text>
          <Text style={styles.sampleBadge}>SAMPLE DATA</Text>
        </View>

        {filteredWorkshops.length > 0 ? (
          filteredWorkshops.map(workshop => (
            <WorkshopCard
              key={workshop.id}
              workshop={workshop}
              onSelect={setSelectedWorkshop}
              onUpdateStatus={updateStatus}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Wrench size={26} color="#98A2B3" />
            <Text style={styles.emptyTitle}>No workshops found</Text>
            <Text style={styles.emptySubtitle}>
              Try another search or status filter.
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

        <Text style={styles.footer}>MY BE DRIVE · WORKSHOP MANAGEMENT</Text>
      </ScrollView>

      {selectedWorkshop && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setSelectedWorkshop(null)}
          />

          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalEyebrow}>WORKSHOP DETAILS</Text>
                <Text style={styles.modalTitle}>{selectedWorkshop.name}</Text>
              </View>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedWorkshop(null)}
              >
                <X size={19} color="#344054" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalDescription}>
              {selectedWorkshop.description}
            </Text>

            <View style={styles.detailRow}>
              <ShieldCheck size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Owner</Text>
                <Text style={styles.detailValue}>{selectedWorkshop.owner}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Wrench size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Vehicle category</Text>
                <Text style={styles.detailValue}>
                  {selectedWorkshop.category}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MapPin size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Address</Text>
                <Text style={styles.detailValue}>
                  {selectedWorkshop.address}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Clock size={17} color="#667085" />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Status</Text>
                <Text style={styles.detailValue}>
                  {selectedWorkshop.status}
                </Text>
              </View>
            </View>

            {selectedWorkshop.status === 'Pending' ? (
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.modalReject}
                  onPress={() => updateStatus(selectedWorkshop, 'Rejected')}
                >
                  <Text style={styles.modalRejectText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalApprove}
                  onPress={() => updateStatus(selectedWorkshop, 'Approved')}
                >
                  <CheckCircle2 size={17} color="#FFFFFF" />
                  <Text style={styles.modalApproveText}>Approve</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={[
                  styles.modalSuspend,
                  selectedWorkshop.status === 'Suspended' &&
                    styles.modalRestore,
                ]}
                onPress={() =>
                  updateStatus(
                    selectedWorkshop,
                    selectedWorkshop.status === 'Suspended'
                      ? 'Approved'
                      : 'Suspended',
                  )
                }
              >
                <Text style={styles.modalSuspendText}>
                  {selectedWorkshop.status === 'Suspended'
                    ? 'Restore workshop'
                    : 'Suspend workshop'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default ManageWorkshops;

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
    paddingHorizontal: 20,
    gap: 10,
    paddingVertical: 18,
  },
  summaryCard: {
    width: 118,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#667085',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#101828',
    marginTop: 8,
  },
  pendingValue: {
    color: '#D97706',
  },
  approvedValue: {
    color: '#15803D',
  },
  dangerValue: {
    color: '#DC2626',
  },
  summaryCaption: {
    fontSize: 11,
    color: '#98A2B3',
    marginTop: 3,
  },
  notice: {
    marginHorizontal: 20,
    marginBottom: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  noticeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#92400E',
  },
  noticeSubtitle: {
    fontSize: 12,
    color: '#B45309',
    lineHeight: 17,
    marginTop: 2,
  },
  searchBox: {
    height: 50,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7EC',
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
    justifyContent: 'space-between',
    alignItems: 'center',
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
  filterText: {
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  sampleBadge: {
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
  workshopCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  workshopIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workshopMain: {
    flex: 1,
  },
  workshopName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  ownerText: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 14,
  },
  categoryBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#344054',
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
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  approvedBadge: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  approvedDot: {
    backgroundColor: '#16A34A',
  },
  approvedText: {
    color: '#15803D',
  },
  pendingBadge: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  pendingDot: {
    backgroundColor: '#D97706',
  },
  pendingText: {
    color: '#B45309',
  },
  rejectedBadge: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  rejectedDot: {
    backgroundColor: '#DC2626',
  },
  rejectedText: {
    color: '#DC2626',
  },
  suspendedBadge: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E4E7EC',
  },
  suspendedDot: {
    backgroundColor: '#667085',
  },
  suspendedText: {
    color: '#344054',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  addressText: {
    flex: 1,
    fontSize: 12,
    color: '#667085',
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: '#344054',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E4E7EC',
    marginVertical: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rejectButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  rejectText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
  },
  approveButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  approveText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  viewDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewDetailsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EA580C',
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
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#667085',
    textAlign: 'center',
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
    paddingTop: 22,
    paddingBottom: 28,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  modalEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EA580C',
    letterSpacing: 1,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#101828',
    marginTop: 4,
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
  modalDescription: {
    fontSize: 13,
    color: '#667085',
    lineHeight: 20,
    marginTop: 14,
    marginBottom: 10,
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
    fontSize: 13,
    fontWeight: '600',
    color: '#344054',
    marginTop: 2,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  modalReject: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalRejectText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },
  modalApprove: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  modalApproveText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalSuspend: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  modalRestore: {
    backgroundColor: '#16A34A',
  },
  modalSuspendText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
