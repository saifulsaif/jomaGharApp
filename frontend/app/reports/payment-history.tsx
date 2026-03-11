import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../src/constants/colors';
import { BN, formatBengaliCurrency, formatBengaliDate } from '../../src/constants/bengali';

interface Payment {
  id: number;
  memberName: string;
  amount: number;
  date: string;
  type: 'deposit' | 'withdrawal';
  status: 'completed' | 'pending';
}

export default function PaymentHistoryScreen() {
  const payments: Payment[] = [
    { id: 1, memberName: 'Habibur Rahman', amount: 17000, date: '2026-02-06', type: 'deposit', status: 'completed' },
    { id: 2, memberName: 'saiful saif', amount: 2000, date: '2026-01-01', type: 'deposit', status: 'completed' },
    { id: 3, memberName: 'করিম উদ্দিন', amount: 5000, date: '2026-01-15', type: 'withdrawal', status: 'completed' },
    { id: 4, memberName: 'saiful saif', amount: 2000, date: '2026-02-01', type: 'deposit', status: 'completed' },
    { id: 5, memberName: 'ফাতেমা খাতুন', amount: 3000, date: '2026-02-05', type: 'deposit', status: 'pending' },
  ];

  const renderPayment = ({ item }: { item: Payment }) => {
    const isDeposit = item.type === 'deposit';
    return (
      <View style={styles.paymentCard}>
        <View style={[styles.typeIcon, isDeposit ? styles.depositIcon : styles.withdrawalIcon]}>
          <Ionicons
            name={isDeposit ? 'arrow-down' : 'arrow-up'}
            size={18}
            color={isDeposit ? Colors.success : Colors.error}
          />
        </View>
        <View style={styles.paymentInfo}>
          <Text style={styles.memberName}>{item.memberName}</Text>
          <Text style={styles.paymentDate}>{formatBengaliDate(item.date)}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={[styles.amount, isDeposit ? styles.depositAmount : styles.withdrawalAmount]}>
            {isDeposit ? '+' : '-'}{formatBengaliCurrency(item.amount)}
          </Text>
          <View style={[styles.statusBadge, item.status === 'pending' && styles.pendingBadge]}>
            <Text style={[styles.statusText, item.status === 'pending' && styles.pendingText]}>
              {item.status === 'completed' ? 'সম্পন্ন' : 'পেন্ডিং'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.paymentHistory,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={payments}
        renderItem={renderPayment}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 16 },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  depositIcon: { backgroundColor: '#DCFCE7' },
  withdrawalIcon: { backgroundColor: '#FEE2E2' },
  paymentInfo: { flex: 1 },
  memberName: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  paymentDate: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  amountContainer: { alignItems: 'flex-end' },
  amount: { fontSize: 16, fontWeight: '700' },
  depositAmount: { color: Colors.success },
  withdrawalAmount: { color: Colors.error },
  statusBadge: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#DCFCE7',
  },
  pendingBadge: { backgroundColor: '#FEF3C7' },
  statusText: { fontSize: 10, fontWeight: '500', color: Colors.success },
  pendingText: { color: Colors.warning },
});
