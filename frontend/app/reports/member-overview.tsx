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

export default function MemberOverviewScreen() {
  const stats = {
    totalMembers: 6,
    activeMembers: 5,
    inactiveMembers: 1,
    newThisMonth: 2,
  };

  const topMembers = [
    { id: 1, name: 'saiful saif', totalDeposit: 15000, role: 'অ্যাডমিন' },
    { id: 2, name: 'Habibur Rahman', totalDeposit: 12000, role: 'অ্যাডমিন' },
    { id: 3, name: 'Zibon Miah', totalDeposit: 10000, role: 'সদস্য' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.memberOverview,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="people" size={24} color={Colors.primary} />
            <Text style={styles.statValue}>{toBengaliNumber(stats.totalMembers)}</Text>
            <Text style={styles.statLabel}>মোট সদস্য</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            <Text style={styles.statValue}>{toBengaliNumber(stats.activeMembers)}</Text>
            <Text style={styles.statLabel}>সক্রিয়</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="close-circle" size={24} color={Colors.error} />
            <Text style={styles.statValue}>{toBengaliNumber(stats.inactiveMembers)}</Text>
            <Text style={styles.statLabel}>নিষ্ক্রিয়</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={24} color={Colors.info} />
            <Text style={styles.statValue}>{toBengaliNumber(stats.newThisMonth)}</Text>
            <Text style={styles.statLabel}>নতুন (এ মাস)</Text>
          </View>
        </View>

        {/* Top Members */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>শীর্ষ জমাকারী</Text>
          {topMembers.map((member, index) => (
            <View key={member.id} style={styles.memberRow}>
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>{index + 1}</Text>
              </View>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberRole}>{member.role}</Text>
              </View>
              <Text style={styles.memberAmount}>{formatBengaliCurrency(member.totalDeposit)}</Text>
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
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  statCard: {
    width: '47%',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  statValue: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary, marginTop: 8 },
  statLabel: { fontSize: 13, color: Colors.textMuted, marginTop: 4 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginBottom: 12 },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  memberInfo: { flex: 1 },
  memberName: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  memberRole: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  memberAmount: { fontSize: 15, fontWeight: '600', color: Colors.success },
});
