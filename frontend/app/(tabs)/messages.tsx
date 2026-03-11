import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../src/constants/colors';
import { BN, formatBengaliDate } from '../../src/constants/bengali';
import { useAuthStore } from '../../src/store/authStore';
import apiService from '../../src/services/api';

interface Message {
  id: number;
  sender_id: number;
  sender_name: string;
  sender_image?: string;
  message: string;
  type: 'text' | 'image' | 'file';
  created_at: string;
  is_own: boolean;
}

export default function MessagesScreen() {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await apiService.getMessages();
      setMessages(response?.data || response || []);
    } catch (error) {
      // Use mock data for now
      setMessages([
        {
          id: 1,
          sender_id: 2,
          sender_name: 'রহিম মিয়া',
          message: 'এই মাসে কত টাকা জমা দেব?',
          type: 'text',
          created_at: '2026-03-01T10:30:00',
          is_own: false,
        },
        {
          id: 2,
          sender_id: 1,
          sender_name: 'আমি',
          message: 'আমি ৫০০০ টাকা দিতে পারি',
          type: 'text',
          created_at: '2026-03-01T10:32:00',
          is_own: true,
        },
        {
          id: 3,
          sender_id: 3,
          sender_name: 'করিম সাহেব',
          message: 'আমিও একই পরিমাণ 👍',
          type: 'text',
          created_at: '2026-03-01T10:33:00',
          is_own: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      // Optimistic update
      const tempMessage: Message = {
        id: Date.now(),
        sender_id: user?.id || 0,
        sender_name: `${user?.first_name} ${user?.last_name}`,
        message: newMessage,
        type: 'text',
        created_at: new Date().toISOString(),
        is_own: true,
      };
      setMessages((prev) => [...prev, tempMessage]);
      setNewMessage('');

      await apiService.sendMessage({
        somiti_id: user?.somiti_id || 1,
        message: newMessage,
        type: 'text',
      });
    } catch (error) {
      console.log('Message send error:', error);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageContainer, item.is_own && styles.ownMessageContainer]}>
      {!item.is_own && (
        <Image
          source={{ uri: item.sender_image || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
          style={styles.senderImage}
        />
      )}
      <View style={[styles.messageBubble, item.is_own && styles.ownMessageBubble]}>
        {!item.is_own && <Text style={styles.senderName}>{item.sender_name}</Text>}
        <Text style={[styles.messageText, item.is_own && styles.ownMessageText]}>
          {item.message}
        </Text>
        <Text style={[styles.messageTime, item.is_own && styles.ownMessageTime]}>
          {new Date(item.created_at).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.groupIcon}>
            <Ionicons name="people" size={24} color={Colors.primary} />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>জমাঘর সমিতি</Text>
            <Text style={styles.headerSubtitle}>৬ জন সদস্য অনলাইন</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="search" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="ellipsis-vertical" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages List */}
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
      />

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachButton}>
            <Ionicons name="add-circle" size={28} color={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="বার্তা লিখুন..."
              placeholderTextColor={Colors.textMuted}
              value={newMessage}
              onChangeText={setNewMessage}
              multiline
            />
            <TouchableOpacity style={styles.emojiButton}>
              <Ionicons name="happy-outline" size={24} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={20} color={Colors.textLight} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  headerIcon: {
    padding: 8,
  },
  messagesList: {
    padding: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  ownMessageContainer: {
    justifyContent: 'flex-end',
  },
  senderImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '75%',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    padding: 12,
  },
  ownMessageBubble: {
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  ownMessageText: {
    color: Colors.textLight,
  },
  messageTime: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  ownMessageTime: {
    color: 'rgba(255,255,255,0.7)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.cardBackground,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  attachButton: {
    padding: 6,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.background,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 8,
    maxHeight: 120,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    maxHeight: 100,
  },
  emojiButton: {
    padding: 4,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
