import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Wrench,
  MapPin,
  Phone,
  Clock,
  Pencil,
  Check,
  X,
  Plus,
  Trash2,
  Star,
} from 'lucide-react-native';

const Field = ({ label, value, editable, onChangeText, multiline = false }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={String(value ?? '')}
      editable={Boolean(editable)}
      onChangeText={onChangeText}
      placeholder={`Enter ${label.toLowerCase()}`}
      placeholderTextColor="#98A2B3"
      multiline={Boolean(multiline)}
      textAlignVertical={multiline ? 'top' : 'center'}
      style={[
        styles.input,
        multiline && styles.multiline,
        !editable && styles.readOnly,
      ]}
    />
  </View>
);

const ManageWorkshop = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [newService, setNewService] = useState('');

  const [workshop, setWorkshop] = useState({
    name: 'City Auto Garage',
    category: 'Car & Bike Repair',
    address: 'Samanabad, Faisalabad',
    phone: '03001234567',
    hours: '9:00 AM - 9:00 PM',
    description: 'Professional vehicle repair and maintenance services.',
    services: ['Engine Repair', 'Oil Change', 'Brake Service', 'AC Repair'],
    rating: '4.8',
    status: 'Approved',
  });

  const [form, setForm] = useState({ ...workshop });

  const updateField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const startEditing = () => {
    setForm({ ...workshop, services: [...workshop.services] });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setForm({ ...workshop, services: [...workshop.services] });
    setIsEditing(false);
    setNewService('');
  };

  const saveChanges = () => {
    if (
      !String(form.name || '').trim() ||
      !String(form.address || '').trim() ||
      !String(form.phone || '').trim()
    ) {
      Alert.alert(
        'Required fields',
        'Please fill in the name, address and phone number.',
      );
      return;
    }

    setWorkshop({ ...form, services: [...form.services] });
    setIsEditing(false);
    Alert.alert('Success', 'Workshop details updated successfully.');
  };

  const addService = () => {
    const service = newService.trim();
    if (!service) return;

    const exists = form.services.some(
      item => item.toLowerCase() === service.toLowerCase(),
    );
    if (exists) {
      Alert.alert('Already exists', 'This service is already added.');
      return;
    }

    updateField('services', [...form.services, service]);
    setNewService('');
  };

  const removeService = index => {
    updateField(
      'services',
      form.services.filter((_, i) => i !== index),
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Wrench size={20} color="#EA580C" />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>My Workshop</Text>
          <Text style={styles.headerSubtitle}>Manage your business listing</Text>
        </View>

        {!isEditing && (
          <TouchableOpacity
            style={styles.editButton}
            onPress={startEditing}
            activeOpacity={0.85}
          >
            <Pencil size={15} color="#FFFFFF" />
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View style={styles.largeIcon}>
              <Wrench size={30} color="#EA580C" />
            </View>

            <View style={styles.approvedBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.approvedText}>{workshop.status}</Text>
            </View>
          </View>

          <Text style={styles.workshopName}>{workshop.name}</Text>
          <Text style={styles.category}>{workshop.category}</Text>

          <View style={styles.ratingRow}>
            <Star size={15} color="#F59E0B" fill="#F59E0B" />
            <Text style={styles.rating}>{workshop.rating}</Text>
            <Text style={styles.ratingCaption}>Workshop rating</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryInfo}>
            <MapPin size={16} color="#667085" />
            <Text style={styles.summaryInfoText}>{workshop.address}</Text>
          </View>

          <View style={styles.summaryInfo}>
            <Phone size={16} color="#667085" />
            <Text style={styles.summaryInfoText}>{workshop.phone}</Text>
          </View>

          <View style={styles.summaryInfoLast}>
            <Clock size={16} color="#667085" />
            <Text style={styles.summaryInfoText}>{workshop.hours}</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Business Information</Text>
          <Text style={styles.sectionHint}>Keep details updated</Text>
        </View>

        <View style={styles.card}>
          <Field
            label="Workshop Name"
            value={form.name}
            editable={isEditing}
            onChangeText={value => updateField('name', value)}
          />
          <Field
            label="Workshop Category"
            value={form.category}
            editable={isEditing}
            onChangeText={value => updateField('category', value)}
          />
          <Field
            label="Address"
            value={form.address}
            editable={isEditing}
            onChangeText={value => updateField('address', value)}
            multiline
          />
          <Field
            label="Phone Number"
            value={form.phone}
            editable={isEditing}
            onChangeText={value => updateField('phone', value)}
          />
          <Field
            label="Working Hours"
            value={form.hours}
            editable={isEditing}
            onChangeText={value => updateField('hours', value)}
          />
          <Field
            label="Description"
            value={form.description}
            editable={isEditing}
            onChangeText={value => updateField('description', value)}
            multiline
          />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Services</Text>
          <Text style={styles.sectionHint}>{form.services.length} listed</Text>
        </View>

        <View style={styles.card}>
          {form.services.map((service, index) => (
            <View
              key={`${service}-${index}`}
              style={[
                styles.serviceRow,
                index === form.services.length - 1 &&
                  !isEditing &&
                  styles.serviceRowLast,
              ]}
            >
              <View style={styles.serviceIcon}>
                <Wrench size={15} color="#EA580C" />
              </View>

              <Text style={styles.serviceName}>{service}</Text>

              {isEditing && (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => removeService(index)}
                >
                  <Trash2 size={16} color="#DC2626" />
                </TouchableOpacity>
              )}
            </View>
          ))}

          {isEditing && (
            <View style={styles.addServiceRow}>
              <TextInput
                value={String(newService)}
                onChangeText={setNewService}
                placeholder="Add a service"
                placeholderTextColor="#98A2B3"
                style={styles.serviceInput}
                returnKeyType="done"
                onSubmitEditing={addService}
              />

              <TouchableOpacity
                style={styles.addButton}
                onPress={addService}
                activeOpacity={0.85}
              >
                <Plus size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {isEditing ? (
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={cancelEditing}
              activeOpacity={0.8}
            >
              <X size={17} color="#344054" />
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveChanges}
              activeOpacity={0.85}
            >
              <Check size={17} color="#FFFFFF" />
              <Text style={styles.saveText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.manageButton}
            onPress={startEditing}
            activeOpacity={0.85}
          >
            <Pencil size={17} color="#FFFFFF" />
            <Text style={styles.manageButtonText}>Edit Workshop Details</Text>
          </TouchableOpacity>
        )}

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Keep your listing accurate</Text>
          <Text style={styles.tipText}>
            Customers use your location, phone number and services to decide
            which workshop to visit.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ManageWorkshop;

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
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#101828',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: '#EA580C',
  },
  editText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  largeIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  approvedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#16A34A',
  },
  approvedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  workshopName: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
  },
  category: {
    marginTop: 4,
    fontSize: 13,
    color: '#667085',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  ratingCaption: {
    fontSize: 12,
    color: '#667085',
  },
  divider: {
    height: 1,
    backgroundColor: '#E4E7EC',
    marginVertical: 16,
  },
  summaryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  summaryInfoLast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryInfoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: '#344054',
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },
  sectionHint: {
    fontSize: 12,
    color: '#667085',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: '#344054',
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#101828',
    backgroundColor: '#FFFFFF',
  },
  readOnly: {
    backgroundColor: '#F9FAFB',
  },
  multiline: {
    minHeight: 76,
    paddingTop: 12,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  serviceRowLast: {
    borderBottomWidth: 0,
  },
  serviceIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
  },
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addServiceRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  serviceInput: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#101828',
    backgroundColor: '#F9FAFB',
  },
  addButton: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#344054',
  },
  saveButton: {
    flex: 1.5,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  saveText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  manageButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: '#EA580C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  manageButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tipCard: {
    marginTop: 18,
    padding: 14,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    borderRadius: 14,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#667085',
    lineHeight: 18,
  },
});
