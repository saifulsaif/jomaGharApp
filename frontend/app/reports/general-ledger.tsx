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
import { BN, formatBengaliDate } from '../../src/constants/bengali';

interface Ledger {
  id: number;
  date: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

export default function GeneralLedgerScreen() {
  const ledgerEntries: Ledger[] = [
    { id: 1, date: '2026-01-01', description: 'প্রারম্ভিক ব্যালেন্স', debit: 0, credit: 10000, balance: 10000 },
    { id: 2, date: '2026-01-15', description: 'মাসিক জমা - saiful', debit: 0, credit: 2000, balance: 12000 },
    { id: 3, date: '2026-01-20', description: 'মাসিক জমা - Habibur', debit: 0, credit: 5000, balance: 17000 },
    { id: 4, date: '2026-02-01', description: 'উত্তোলন - করিম', debit: 5000, credit: 0, balance: 12000 },
    { id: 5, date: '2026-02-06', description: 'মাসিক জমা - Habibur', debit: 0, credit: 17000, balance: 29000 },
  ];

  const renderHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={[styles.headerCell, styles.dateCell]}>তারিখ</Text>
      <Text style={[styles.headerCell, styles.descCell]}>বিবরণ</Text>
      <Text style={[styles.headerCell, styles.amountCell]}>ডেবিট</Text>
      <Text style={[styles.headerCell, styles.amountCell]}>ক্রেডিট</Text>
      <Text style={[styles.headerCell, styles.amountCell]}>ব্যালেন্স</Text>
    </View>
  );

  const renderItem = ({ item }: { item: Ledger }) => (
    <View style={styles.tableRow}>
      <Text style={[styles.cell, styles.dateCell]}>{formatBengaliDate(item.date)}</Text>
      <Text style={[styles.cell, styles.descCell]} numberOfLines={1}>{item.description}</Text>
      <Text style={[styles.cell, styles.amountCell, item.debit > 0 && styles.debitText]}>
        {item.debit > 0 ? `৳${item.debit}` : '-'}
      </Text>
      <Text style={[styles.cell, styles.amountCell, item.credit > 0 && styles.creditText]}>
        {item.credit > 0 ? `৳${item.credit}` : '-'}
      </Text>
      <Text style={[styles.cell, styles.amountCell, styles.balanceText]}>৳{item.balance}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.generalLedger,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={ledgerEntries}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        stickyHeaderIndices={[0]}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 16 },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  headerCell: { color: Colors.textLight, fontSize: 11, fontWeight: '600', textAlign: 'center' },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 6,
  },
  cell: { fontSize: 11, color: Colors.textPrimary, textAlign: 'center' },
  dateCell: { width: '20%' },
  descCell: { width: '30%', textAlign: 'left' },
  amountCell: { width: '16%' },
  debitText: { color: Colors.error },
  creditText: { color: Colors.success },
  balanceText: { fontWeight: '600', color: Colors.primary },
});
