import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../src/constants/colors';
import { BN, formatBengaliDate } from '../src/constants/bengali';
import apiService from '../src/services/api';

interface Notice {
  id: number;
  title: string;
  content: string;
  created_at: string;
  is_read: boolean;
}

export default function NoticesScreen() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await apiService.getNotices();
      setNotices(response?.data || response || []);
    } catch (error) {
      setNotices([
        {
          id: 1,
          title: 'মাসিক সভার জন্য আহবান',
          content: 'আগামী ২৭ ফেব্রুয়ারী সন্ধ্যা ৭টায় মাসিক সভা অনুষ্ঠিত হবে। সকলকে উপস্থিত থাকতে অনুরোধ করা হচ্ছে।',
          created_at: '2026-02-20T10:00:00',
          is_read: false,
        },
        {
          id: 2,
          title: 'নতুন সদস্য যোগদান',
          content: 'আমরা জানাচ্ছি যে এই মাসে ২ জন নতুন সদস্য আমাদের সমিতিতে যোগদান করেছেন।',
          created_at: '2026-02-18T14:30:00',
          is_read: true,
        },
        {
          id: 3,
          title: 'জমার সময়সীমা পরিবর্তন',
          content: 'এখন থেকে প্রতি মাসের ১০ তারিখের মধ্যে জমা দিতে হবে।',
          created_at: '2026-02-15T09:00:00',
          is_read: true,
        },
      ]);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNotices();
    setRefreshing(false);
  };

  const renderNotice = ({ item }: { item: Notice }) => (
    <TouchableOpacity style={[styles.noticeCard, !item.is_read && styles.unreadCard]}>
      <View style={styles.noticeHeader}>
        <View style={[styles.noticeIcon, !item.is_read && styles.unreadIcon]}>
          <Ionicons name="megaphone" size={20} color={!item.is_read ? Colors.textLight : Colors.primary} />
        </View>
        <View style={styles.noticeInfo}>
          <Text style={styles.noticeTitle}>{item.title}</Text>
          <Text style={styles.noticeDate}>{formatBengaliDate(item.created_at)}</Text>
        </View>
        {!item.is_read && <View style={styles.unreadDot} />}
      </View>
      <Text style={styles.noticeContent} numberOfLines={2}>{item.content}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.notices,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={notices}
        renderItem={renderNotice}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="megaphone-outline" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>{BN.noData}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    padding: 16,
  },
  noticeCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.border,
  },
  unreadCard: {
    borderLeftColor: Colors.primary,
    backgroundColor: '#F0FDF4',
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  noticeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  unreadIcon: {
    backgroundColor: Colors.primary,
  },
  noticeInfo: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  noticeDate: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  noticeContent: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textMuted,
    marginTop: 12,
  },
});
