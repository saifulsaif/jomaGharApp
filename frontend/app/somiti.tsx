import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../src/constants/colors';
import { BN, formatBengaliCurrency, toBengaliNumber } from '../src/constants/bengali';
import apiService from '../src/services/api';

interface Somiti {
  id: number;
  name: string;
  logo?: string;
  description?: string;
  total_members: number;
  total_balance: number;
  created_at: string;
  is_active: boolean;
}

export default function SomitiScreen() {
  const [somitis, setSomitis] = useState<Somiti[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchSomitis();
  }, []);

  const fetchSomitis = async () => {
    try {
      const response = await apiService.getSomitiList();
      setSomitis(response?.data || response || []);
    } catch (error) {
      setSomitis([
        {
          id: 1,
          name: 'জয়পুর সমাজ কল্যাণ সমিতি',
          total_members: 6,
          total_balance: 30000,
          created_at: '2025-03-15',
          is_active: true,
        },
        {
          id: 2,
          name: 'ধানমন্ডি সঞ্চয় সমিতি',
          total_members: 15,
          total_balance: 125000,
          created_at: '2024-01-01',
          is_active: true,
        },
      ]);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSomitis();
    setRefreshing(false);
  };

  const renderSomiti = ({ item }: { item: Somiti }) => (
    <TouchableOpacity style={styles.somitiCard}>
      <View style={styles.somitiLogo}>
        {item.logo ? (
          <Image source={{ uri: item.logo }} style={styles.logoImage} />
        ) : (
          <Ionicons name="people-circle" size={32} color={Colors.primary} />
        )}
      </View>
      <View style={styles.somitiInfo}>
        <Text style={styles.somitiName}>{item.name}</Text>
        <View style={styles.somitiStats}>
          <View style={styles.statItem}>
            <Ionicons name="people" size={14} color={Colors.textMuted} />
            <Text style={styles.statText}>{toBengaliNumber(item.total_members)} সদস্য</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="wallet" size={14} color={Colors.textMuted} />
            <Text style={styles.statText}>{formatBengaliCurrency(item.total_balance)}</Text>
          </View>
        </View>
      </View>
      <View style={[styles.statusBadge, item.is_active && styles.activeBadge]}>
        <Text style={[styles.statusText, item.is_active && styles.activeText]}>
          {item.is_active ? BN.active : 'নিষ্ক্রিয়'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.somiti,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={24} color={Colors.primary} />
            </TouchableOpacity>
          ),
        }}
      />

      {/* Join Somiti Card */}
      <View style={styles.joinCard}>
        <View style={styles.joinIcon}>
          <Ionicons name="qr-code" size={32} color={Colors.primary} />
        </View>
        <View style={styles.joinContent}>
          <Text style={styles.joinTitle}>নতুন সমিতিতে যোগ দিন</Text>
          <Text style={styles.joinSubtitle}>QR কোড স্ক্যান করুন বা লিংক দিয়ে যোগ দিন</Text>
        </View>
        <TouchableOpacity style={styles.scanButton}>
          <Ionicons name="scan" size={20} color={Colors.textLight} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>আমার সমিতিসমূহ</Text>

      <FlatList
        data={somitis}
        renderItem={renderSomiti}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-circle-outline" size={48} color={Colors.textMuted} />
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
  addButton: {
    padding: 8,
  },
  joinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    margin: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  joinIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  joinContent: {
    flex: 1,
  },
  joinTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: 4,
  },
  joinSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  scanButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  somitiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  somitiLogo: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  logoImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  somitiInfo: {
    flex: 1,
  },
  somitiName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  somitiStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  activeText: {
    color: Colors.success,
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
