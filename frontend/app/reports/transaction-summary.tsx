import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../src/constants/colors';
import { BN, formatBengaliCurrency, toBengaliNumber } from '../../src/constants/bengali';

export default function TransactionSummaryScreen() {
  const summary = {
    totalDeposits: 45000,
    totalWithdrawals: 15000,
    netBalance: 30000,
    depositCount: 25,
    withdrawalCount: 5,
  };

  const monthlyData = [
    { month: 'জানুয়ারী', deposits: 12000, withdrawals: 3000 },
    { month: 'ফেব্রুয়ারী', deposits: 15000, withdrawals: 5000 },
    { month: 'মার্চ', deposits: 18000, withdrawals: 7000 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.transactionSummary,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: '#DCFCE7' }]}>
            <Text style={[styles.summaryValue, { color: Colors.success }]}>
              {formatBengaliCurrency(summary.totalDeposits)}
            </Text>
            <Text style={styles.summaryLabel}>মোট জমা</Text>
            <Text style={styles.countText}>{toBengaliNumber(summary.depositCount)} টি লেনদেন</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#FEE2E2' }]}>
            <Text style={[styles.summaryValue, { color: Colors.error }]}>
              {formatBengaliCurrency(summary.totalWithdrawals)}
            </Text>
            <Text style={styles.summaryLabel}>মোট উত্তোলন</Text>
            <Text style={styles.countText}>{toBengaliNumber(summary.withdrawalCount)} টি লেনদেন</Text>
          </View>
        </View>

        {/* Net Balance */}
        <View style={styles.netBalanceCard}>
          <Text style={styles.netBalanceLabel}>নেট ব্যালেন্স</Text>
          <Text style={styles.netBalanceValue}>{formatBengaliCurrency(summary.netBalance)}</Text>
        </View>

        {/* Monthly Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>মাসিক বিবরণী</Text>
          {monthlyData.map((item, index) => (
            <View key={index} style={styles.monthRow}>
              <Text style={styles.monthName}>{item.month}</Text>
              <View style={styles.monthValues}>
                <View style={styles.valueItem}>
                  <Ionicons name="arrow-down" size={14} color={Colors.success} />
                  <Text style={[styles.monthValue, { color: Colors.success }]}>
                    +{formatBengaliCurrency(item.deposits)}
                  </Text>
                </View>
                <View style={styles.valueItem}>
                  <Ionicons name="arrow-up" size={14} color={Colors.error} />
                  <Text style={[styles.monthValue, { color: Colors.error }]}>
                    -{formatBengaliCurrency(item.withdrawals)}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollView: { flex: 1, padding: 16 },
  summaryRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  summaryCard: { flex: 1, borderRadius: 14, padding: 16 },
  summaryValue: { fontSize: 20, fontWeight: '700' },
  summaryLabel: { fontSize: 14, color: Colors.textPrimary, marginTop: 4 },
  countText: { fontSize: 12, color: Colors.textMuted, marginTop: 4 },
  netBalanceCard: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  netBalanceLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  netBalanceValue: { fontSize: 32, fontWeight: '700', color: Colors.textLight, marginTop: 4 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginBottom: 12 },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  monthName: { fontSize: 15, fontWeight: '500', color: Colors.textPrimary },
  monthValues: { flexDirection: 'row', gap: 16 },
  valueItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  monthValue: { fontSize: 14, fontWeight: '600' },
});
