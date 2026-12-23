import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Modal,
  Alert,
  Linking,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  MessageCircle,
  Phone,
  Search,
  ArrowLeft,
  Send,
  PhoneCall,
  CheckCheck,
  X,
} from 'lucide-react-native';

const initialMessages = [
  {
    id: '1',
    name: 'Ali Ahmed',
    phone: '+923001234567',
    workshop: 'City Auto Garage',
    text: 'Can you repair my Honda Civic today?',
    time: '10:30 AM',
    unread: 2,
    online: true,
    chat: [
      { id: 'a', text: 'Assalam o Alaikum, I need a repair.', mine: false },
      { id: 'b', text: 'Walaikum Assalam! How can we help?', mine: true },
      { id: 'c', text: 'Can you repair my Honda Civic today?', mine: false },
    ],
  },
  {
    id: '2',
    name: 'Usman Tariq',
    phone: '+923111234567',
    workshop: 'City Auto Garage',
    text: 'What are your opening hours?',
    time: '9:45 AM',
    unread: 1,
    online: false,
    chat: [{ id: 'd', text: 'What are your opening hours?', mine: false }],
  },
  {
    id: '3',
    name: 'Hamza Khan',
    phone: '+923221234567',
    workshop: 'City Auto Garage',
    text: 'Thank you for the service!',
    time: 'Yesterday',
    unread: 0,
    online: false,
    chat: [{ id: 'e', text: 'Thank you for the service!', mine: false }],
  },
];

const initialCalls = [
  {
    id: '1',
    name: 'Bilal Hussain',
    phone: '+923331234567',
    type: 'Incoming',
    time: '10:15 AM',
    status: 'Missed',
  },
  {
    id: '2',
    name: 'Ahmed Raza',
    phone: '+923451234567',
    type: 'Outgoing',
    time: 'Yesterday',
    status: 'Completed',
  },
  {
    id: '3',
    name: 'Usman Tariq',
    phone: '+923111234567',
    type: 'Incoming',
    time: 'Yesterday',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'Ali Ahmed',
    phone: '+923001234567',
    type: 'Incoming',
    time: 'Monday',
    status: 'Missed',
  },
];

const EmptyState = ({ text }) => (
  <View style={styles.emptyState}>
    <MessageCircle size={26} color="#98A2B3" />
    <Text style={styles.emptyText}>{text}</Text>
  </View>
);

const OwnerCommunication = () => {
  const [activeTab, setActiveTab] = useState('Messages');
  const [messages, setMessages] = useState(initialMessages);
  const [calls] = useState(initialCalls);
  const [search, setSearch] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);
  const [reply, setReply] = useState('');

  const filteredMessages = messages.filter(item =>
    `${item.name} ${item.text}`.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredCalls = calls.filter(item =>
    `${item.name} ${item.phone}`.toLowerCase().includes(search.toLowerCase()),
  );

  const unreadCount = messages.reduce((sum, item) => sum + item.unread, 0);
  const missedCount = calls.filter(item => item.status === 'Missed').length;

  const openChat = item => {
    setSelectedChat(item);
    setMessages(prev =>
      prev.map(message =>
        message.id === item.id ? { ...message, unread: 0 } : message,
      ),
    );
  };

  const sendMessage = () => {
    const text = reply.trim();
    if (!text || !selectedChat) return;

    const newMessage = {
      id: `${Date.now()}`,
      text,
      mine: true,
    };

    const updatedChat = [...selectedChat.chat, newMessage];

    setMessages(prev =>
      prev.map(item =>
        item.id === selectedChat.id
          ? { ...item, chat: updatedChat, text, time: 'Now' }
          : item,
      ),
    );

    setSelectedChat(prev => ({ ...prev, chat: updatedChat }));
    setReply('');
  };

  const makeCall = async phone => {
    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      Alert.alert('Unable to call', 'Your device cannot open the phone dialer.');
    }
  };

  const openSMS = async phone => {
    try {
      await Linking.openURL(`sms:${phone}`);
    } catch {
      Alert.alert(
        'Unable to message',
        'Your device cannot open the messaging app.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Communication</Text>
          <Text style={styles.subheading}>Manage your customer contacts</Text>
        </View>
        <View style={styles.headerIcon}>
          <MessageCircle size={20} color="#EA580C" />
        </View>
      </View>

      <View style={styles.topSection}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <MessageCircle size={18} color="#EA580C" />
            <Text style={styles.statNumber}>{unreadCount}</Text>
            <Text style={styles.statLabel}>Unread messages</Text>
          </View>
          <View style={styles.statCard}>
            <Phone size={18} color="#15803D" />
            <Text style={styles.statNumber}>{missedCount}</Text>
            <Text style={styles.statLabel}>Missed calls</Text>
          </View>
        </View>

        <View style={styles.tabs}>
          {['Messages', 'Calls'].map(tab => {
            const selected = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, selected && styles.activeTab]}
                onPress={() => {
                  setActiveTab(tab);
                  setSearch('');
                }}
                activeOpacity={0.85}
              >
                {tab === 'Messages' ? (
                  <MessageCircle
                    size={17}
                    color={selected ? '#FFFFFF' : '#667085'}
                  />
                ) : (
                  <Phone size={17} color={selected ? '#FFFFFF' : '#667085'} />
                )}
                <Text style={[styles.tabText, selected && styles.activeTabText]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.searchBox}>
          <Search size={18} color="#98A2B3" />
          <TextInput
            style={styles.searchInput}
            placeholder={
              activeTab === 'Messages'
                ? 'Search conversations...'
                : 'Search call history...'
            }
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <X size={18} color="#667085" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === 'Messages' ? (
          <>
            <Text style={styles.listTitle}>Customer Messages</Text>
            {filteredMessages.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => openChat(item)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
                  {item.online && <View style={styles.onlineDot} />}
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.nameRow}>
                    <Text style={styles.customerName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.time}>{item.time}</Text>
                  </View>
                  <Text style={styles.messagePreview} numberOfLines={1}>
                    {item.text}
                  </Text>
                  <Text style={styles.workshopLabel}>{item.workshop}</Text>
                </View>

                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
            {filteredMessages.length === 0 && (
              <EmptyState text="No conversations found." />
            )}
          </>
        ) : (
          <>
            <Text style={styles.listTitle}>Call History</Text>
            {filteredCalls.map(item => (
              <View key={item.id} style={styles.card}>
                <View
                  style={[
                    styles.callIcon,
                    item.status === 'Missed' && styles.missedIcon,
                  ]}
                >
                  <PhoneCall
                    size={19}
                    color={item.status === 'Missed' ? '#DC2626' : '#15803D'}
                  />
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.customerName}>{item.name}</Text>
                  <View style={styles.callMeta}>
                    <Text
                      style={[
                        styles.callStatus,
                        item.status === 'Missed' && styles.missedText,
                      ]}
                    >
                      {item.type} · {item.status}
                    </Text>
                    <Text style={styles.time}>{item.time}</Text>
                  </View>
                  <Text style={styles.phoneText}>{item.phone}</Text>
                </View>

                <TouchableOpacity
                  style={styles.callButton}
                  onPress={() => makeCall(item.phone)}
                  activeOpacity={0.85}
                >
                  <Phone size={17} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            ))}
            {filteredCalls.length === 0 && (
              <EmptyState text="No calls found." />
            )}
          </>
        )}

        <Text style={styles.footer}>BEDRIVE · CUSTOMER COMMUNICATION</Text>
      </ScrollView>

      <Modal
        visible={!!selectedChat}
        animationType="slide"
        onRequestClose={() => setSelectedChat(null)}
      >
        {selectedChat && (
          <SafeAreaView style={styles.chatSafe}>
            <KeyboardAvoidingView
              style={styles.chatSafe}
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
              keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
            >
              <View style={styles.chatHeader}>
                <TouchableOpacity
                  onPress={() => setSelectedChat(null)}
                  style={styles.backButton}
                >
                  <ArrowLeft size={20} color="#101828" />
                </TouchableOpacity>

                <View style={styles.chatAvatar}>
                  <Text style={styles.avatarText}>
                    {selectedChat.name.charAt(0)}
                  </Text>
                </View>

                <View style={styles.chatHeaderInfo}>
                  <Text style={styles.customerName}>{selectedChat.name}</Text>
                  <Text style={styles.phoneText}>{selectedChat.phone}</Text>
                </View>

                <TouchableOpacity
                  style={styles.chatCallButton}
                  onPress={() => makeCall(selectedChat.phone)}
                >
                  <Phone size={18} color="#EA580C" />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.chatMessages}
                contentContainerStyle={styles.chatContent}
              >
                {selectedChat.chat.map(item => (
                  <View
                    key={item.id}
                    style={[
                      styles.bubble,
                      item.mine ? styles.myBubble : styles.theirBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.bubbleText,
                        item.mine && styles.myBubbleText,
                      ]}
                    >
                      {item.text}
                    </Text>
                    {item.mine && (
                      <CheckCheck
                        size={14}
                        color="#FFEDD5"
                        style={styles.checkIcon}
                      />
                    )}
                  </View>
                ))}
              </ScrollView>

              <View style={styles.composer}>
                <TextInput
                  style={styles.composerInput}
                  placeholder="Write a message..."
                  placeholderTextColor="#98A2B3"
                  value={reply}
                  onChangeText={setReply}
                  multiline
                />
                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={sendMessage}
                  activeOpacity={0.85}
                >
                  <Send size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.smsLink}
                onPress={() => openSMS(selectedChat.phone)}
              >
                <Text style={styles.smsLinkText}>Open device SMS app</Text>
              </TouchableOpacity>
            </KeyboardAvoidingView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
};

export default OwnerCommunication;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#101828',
    letterSpacing: -0.4,
  },
  subheading: {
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
  topSection: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    padding: 14,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#101828',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
  },
  tabs: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    marginBottom: 14,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 11,
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: '#EA580C',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#667085',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
  },
  searchInput: {
    flex: 1,
    color: '#101828',
    fontSize: 14,
    paddingVertical: 0,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 14,
    marginBottom: 10,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#EA580C',
  },
  onlineDot: {
    position: 'absolute',
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#16A34A',
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cardBody: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  customerName: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  time: {
    fontSize: 11,
    color: '#98A2B3',
  },
  messagePreview: {
    fontSize: 13,
    color: '#667085',
    marginTop: 4,
  },
  workshopLabel: {
    fontSize: 11,
    color: '#EA580C',
    marginTop: 4,
    fontWeight: '600',
  },
  unreadBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  callIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  missedIcon: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  callMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
    marginTop: 4,
  },
  callStatus: {
    fontSize: 12,
    color: '#15803D',
    fontWeight: '600',
  },
  missedText: {
    color: '#DC2626',
  },
  phoneText: {
    fontSize: 12,
    color: '#98A2B3',
    marginTop: 3,
  },
  callButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: 10,
  },
  emptyText: {
    fontSize: 13,
    color: '#667085',
  },
  footer: {
    textAlign: 'center',
    color: '#98A2B3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 14,
  },
  chatSafe: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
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
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatCallButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatMessages: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    gap: 10,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 14,
    padding: 12,
  },
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#EA580C',
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    color: '#101828',
    fontSize: 14,
    lineHeight: 20,
  },
  myBubbleText: {
    color: '#FFFFFF',
  },
  checkIcon: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
  },
  composerInput: {
    flex: 1,
    maxHeight: 110,
    minHeight: 46,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#101828',
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EA580C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smsLink: {
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  smsLinkText: {
    color: '#EA580C',
    fontSize: 12,
    fontWeight: '700',
  },
});
