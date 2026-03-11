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
import { BN, formatBengaliCurrency, formatBengaliDate } from '../src/constants/bengali';
import apiService from '../src/services/api';

interface Transaction {
  id: number;
  type: 'deposit' | 'withdrawal';
  amount: number;
  description?: string;
  member_name: string;
  date: string;
  collected_by?: string;
  status: string;
}

export default function TransactionsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'deposit' | 'withdrawal'>('all');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await apiService.getTransactions({ limit: 50 });
      setTransactions(response?.data || response || []);
    } catch (error) {
      // Mock data
      setTransactions([
        { id: 1, type: 'deposit', amount: 17000, member_name: 'Habibur Rahman', date: '2026-02-06', collected_by: 'Habibur Rahman Robel', status: 'completed' },
        { id: 2, type: 'deposit', amount: 2000, member_name: 'saiful saif', date: '2026-01-01', collected_by: 'Habibur Rahman Robel', status: 'completed' },
        { id: 3, type: 'withdrawal', amount: 5000, member_name: 'করিম উদ্দিন', date: '2026-01-15', status: 'completed' },
        { id: 4, type: 'deposit', amount: 2000, member_name: 'saiful saif', date: '2026-02-01', collected_by: 'Habibur Rahman Robel', status: 'completed' },
        { id: 5, type: 'deposit', amount: 3000, member_name: 'ফাতেমা খাতুন', date: '2026-02-05', collected_by: 'Habibur Rahman Robel', status: 'completed' },
      ]);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter((t) => t.type === filter);

  const renderTransaction = ({ item }: { item: Transaction }) => {
    const isDeposit = item.type === 'deposit';
    return (
      <View style={styles.transactionCard}>
        <View style={[styles.transactionIcon, isDeposit ? styles.depositIcon : styles.withdrawalIcon]}>
          <Ionicons
            name={isDeposit ? 'arrow-down' : 'arrow-up'}
            size={20}
            color={isDeposit ? Colors.success : Colors.error}
          />
        </View>
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionTitle}>
            {isDeposit ? BN.monthlyDeposit : BN.withdrawal}
          </Text>
          <Text style={styles.transactionMember}>{item.member_name}</Text>
          <Text style={styles.transactionDate}>{formatBengaliDate(item.date)}</Text>
        </View>
        <View style={styles.transactionAmountContainer}>
          <Text style={[styles.transactionAmount, isDeposit ? styles.depositAmount : styles.withdrawalAmount]}>
            {isDeposit ? '+' : '-'}{formatBengaliCurrency(item.amount)}
          </Text>
          {item.collected_by && (
            <Text style={styles.collectedBy}>{BN.via}: {item.collected_by}</Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.transactions,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {(['all', 'deposit', 'withdrawal'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.filterTab, filter === type && styles.filterTabActive]}
            onPress={() => setFilter(type)}
          >
            <Text style={[styles.filterText, filter === type && styles.filterTextActive]}>
              {type === 'all' ? 'সব' : type === 'deposit' ? 'জমা' : 'উত্তোলন'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTransactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={48} color={Colors.textMuted} />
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
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.textLight,
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  transactionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  depositIcon: {
    backgroundColor: '#DCFCE7',
  },
  withdrawalIcon: {
    backgroundColor: '#FEE2E2',
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  transactionMember: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  transactionDate: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  transactionAmountContainer: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  depositAmount: {
    color: Colors.success,
  },
  withdrawalAmount: {
    color: Colors.error,
  },
  collectedBy: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 4,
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
