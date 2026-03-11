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
import Colors from '../src/constants/colors';
import { BN, formatBengaliCurrency } from '../src/constants/bengali';
import StatCard from '../src/components/dashboard/StatCard';

export default function FinanceScreen() {
  const stats = {
    totalBalance: 30000,
    totalDeposit: 45000,
    totalWithdrawal: 15000,
    totalProfit: 5000,
    monthlyCollection: 12000,
    pendingAmount: 3000,
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.finance,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>আর্থিক সারসংক্ষেপ</Text>
            <TouchableOpacity style={styles.periodButton}>
              <Text style={styles.periodText}>এই মাস</Text>
              <Ionicons name="chevron-down" size={16} color={Colors.textLight} />
            </TouchableOpacity>
          </View>
          <Text style={styles.totalAmount}>{formatBengaliCurrency(stats.totalBalance)}</Text>
          <Text style={styles.balanceLabel}>{BN.currentBalance}</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            title={BN.totalDeposit}
            value={stats.totalDeposit}
            icon="trending-up-outline"
            iconColor={Colors.success}
            iconBgColor="#DCFCE7"
          />
          <StatCard
            title={BN.totalWithdrawal}
            value={stats.totalWithdrawal}
            icon="trending-down-outline"
            iconColor={Colors.error}
            iconBgColor="#FEE2E2"
          />
          <StatCard
            title="মোট লাভ"
            value={stats.totalProfit}
            icon="cash-outline"
            iconColor={Colors.info}
            iconBgColor="#EEF2FF"
          />
          <StatCard
            title="এ মাসের সংগ্রহ"
            value={stats.monthlyCollection}
            icon="wallet-outline"
            iconColor={Colors.warning}
            iconBgColor="#FEF3C7"
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>দ্রুত কার্যকলাপ</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons name="add-circle" size={24} color={Colors.success} />
              </View>
              <Text style={styles.actionText}>জমা এন্ট্রি</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="remove-circle" size={24} color={Colors.error} />
              </View>
              <Text style={styles.actionText}>উত্তোলন এন্ট্রি</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#EEF2FF' }]}>
                <Ionicons name="receipt" size={24} color={Colors.info} />
              </View>
              <Text style={styles.actionText}>লেজার দেখুন</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="pie-chart" size={24} color={Colors.warning} />
              </View>
              <Text style={styles.actionText}>রিপোর্ট</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pending */}
        <View style={styles.pendingCard}>
          <View style={styles.pendingIcon}>
            <Ionicons name="alert-circle" size={24} color={Colors.warning} />
          </View>
          <View style={styles.pendingContent}>
            <Text style={styles.pendingTitle}>বকেয়া পরিমাণ</Text>
            <Text style={styles.pendingAmount}>{formatBengaliCurrency(stats.pendingAmount)}</Text>
          </View>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>দেখুন</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  summaryCard: {
    backgroundColor: Colors.primary,
    margin: 16,
    padding: 24,
    borderRadius: 20,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  periodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  periodText: {
    fontSize: 12,
    color: Colors.textLight,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.textLight,
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  actionsSection: {
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '47%',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  pendingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 14,
  },
  pendingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  pendingContent: {
    flex: 1,
  },
  pendingTitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  pendingAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.warning,
  },
  viewButton: {
    backgroundColor: Colors.warning,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textLight,
  },
});
