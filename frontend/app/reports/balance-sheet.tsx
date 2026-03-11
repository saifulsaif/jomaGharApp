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
import { BN, formatBengaliCurrency } from '../../src/constants/bengali';

export default function BalanceSheetScreen() {
  const assets = [
    { name: 'নগদ ব্যালেন্স', amount: 30000 },
    { name: 'বিনিয়োগ', amount: 15000 },
    { name: 'ঋণ প্রদান', amount: 5000 },
  ];

  const liabilities = [
    { name: 'পেন্ডিং উত্তোলন', amount: 2000 },
  ];

  const totalAssets = assets.reduce((sum, a) => sum + a.amount, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
  const netWorth = totalAssets - totalLiabilities;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.balanceSheet,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Assets */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trending-up" size={20} color={Colors.success} />
            <Text style={styles.sectionTitle}>সম্পদ (Assets)</Text>
          </View>
          {assets.map((item, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.rowLabel}>{item.name}</Text>
              <Text style={styles.rowValue}>{formatBengaliCurrency(item.amount)}</Text>
            </View>
          ))}
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalLabel}>মোট সম্পদ</Text>
            <Text style={[styles.totalValue, { color: Colors.success }]}>
              {formatBengaliCurrency(totalAssets)}
            </Text>
          </View>
        </View>

        {/* Liabilities */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trending-down" size={20} color={Colors.error} />
            <Text style={styles.sectionTitle}>দায় (Liabilities)</Text>
          </View>
          {liabilities.map((item, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.rowLabel}>{item.name}</Text>
              <Text style={styles.rowValue}>{formatBengaliCurrency(item.amount)}</Text>
            </View>
          ))}
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalLabel}>মোট দায়</Text>
            <Text style={[styles.totalValue, { color: Colors.error }]}>
              {formatBengaliCurrency(totalLiabilities)}
            </Text>
          </View>
        </View>

        {/* Net Worth */}
        <View style={styles.netWorthCard}>
          <Text style={styles.netWorthLabel}>নেট ওয়ার্থ (Net Worth)</Text>
          <Text style={styles.netWorthValue}>{formatBengaliCurrency(netWorth)}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollView: { flex: 1, padding: 16 },
  section: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  rowLabel: { fontSize: 14, color: Colors.textSecondary },
  rowValue: { fontSize: 14, fontWeight: '500', color: Colors.textPrimary },
  totalRow: { borderBottomWidth: 0, marginTop: 8 },
  totalLabel: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  totalValue: { fontSize: 16, fontWeight: '700' },
  netWorthCard: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
  },
  netWorthLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  netWorthValue: { fontSize: 32, fontWeight: '700', color: Colors.textLight, marginTop: 4 },
});
