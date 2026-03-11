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
import { BN, formatBengaliCurrency } from '../../src/constants/bengali';

interface DueItem {
  id: number;
  name: string;
  dueAmount: number;
  monthsDue: number;
  phone: string;
}

export default function DueReportScreen() {
  const dueMembers: DueItem[] = [
    { id: 1, name: 'করিম উদ্দিন', dueAmount: 4000, monthsDue: 2, phone: '01555123456' },
    { id: 2, name: 'ফাতেমা খাতুন', dueAmount: 2000, monthsDue: 1, phone: '01987654321' },
  ];

  const totalDue = dueMembers.reduce((sum, m) => sum + m.dueAmount, 0);

  const renderItem = ({ item }: { item: DueItem }) => (
    <View style={styles.dueCard}>
      <View style={styles.dueIcon}>
        <Ionicons name="alert-circle" size={24} color={Colors.warning} />
      </View>
      <View style={styles.dueInfo}>
        <Text style={styles.dueName}>{item.name}</Text>
        <Text style={styles.dueDetail}>{item.monthsDue} মাস বকেয়া</Text>
        <Text style={styles.duePhone}>{item.phone}</Text>
      </View>
      <View style={styles.dueAmountContainer}>
        <Text style={styles.dueAmount}>{formatBengaliCurrency(item.dueAmount)}</Text>
        <TouchableOpacity style={styles.remindButton}>
          <Ionicons name="notifications" size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.dueReport,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      {/* Total Due Card */}
      <View style={styles.totalCard}>
        <View style={styles.totalIcon}>
          <Ionicons name="alert" size={28} color={Colors.warning} />
        </View>
        <View>
          <Text style={styles.totalLabel}>মোট বকেয়া</Text>
          <Text style={styles.totalAmount}>{formatBengaliCurrency(totalDue)}</Text>
        </View>
      </View>

      <FlatList
        data={dueMembers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="checkmark-circle" size={48} color={Colors.success} />
            <Text style={styles.emptyText}>কোন বকেয়া নেই!</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  totalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    margin: 16,
    padding: 16,
    borderRadius: 14,
    gap: 14,
  },
  totalIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  totalLabel: { fontSize: 13, color: Colors.textSecondary },
  totalAmount: { fontSize: 24, fontWeight: '700', color: Colors.warning },
  list: { paddingHorizontal: 16, paddingBottom: 16 },
  dueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
  },
  dueIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dueInfo: { flex: 1 },
  dueName: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  dueDetail: { fontSize: 12, color: Colors.warning, marginTop: 2 },
  duePhone: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  dueAmountContainer: { alignItems: 'flex-end' },
  dueAmount: { fontSize: 16, fontWeight: '700', color: Colors.warning },
  remindButton: {
    marginTop: 8,
    padding: 6,
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
  },
  emptyContainer: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 16, color: Colors.success, marginTop: 12 },
});
