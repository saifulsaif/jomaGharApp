import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import Colors from '../../src/constants/colors';
import { BN, formatBengaliCurrency, toBengaliNumber } from '../../src/constants/bengali';
import MemberCard from '../../src/components/dashboard/MemberCard';
import StatCard from '../../src/components/dashboard/StatCard';
import TransactionItem from '../../src/components/dashboard/TransactionItem';
import apiService from '../../src/services/api';

export default function DashboardScreen() {
  const { user, logout } = useAuthStore();
  const [activeView, setActiveView] = useState<'somiti' | 'personal'>('personal');
  const [refreshing, setRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [recentTransactions, setRecentTransactions] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      const [dashRes, transRes, membersRes] = await Promise.allSettled([
        apiService.getDashboard(),
        apiService.getTransactions({ limit: 5 }),
        apiService.getMembers(),
      ]);

      if (dashRes.status === 'fulfilled') setDashboardData(dashRes.value);
      if (transRes.status === 'fulfilled') setRecentTransactions(transRes.value?.data || transRes.value || []);
      if (membersRes.status === 'fulfilled') setMembers(membersRes.value?.data || membersRes.value || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const stats = dashboardData || {
    currentBalance: 30000,
    totalDeposit: 30000,
    totalWithdrawal: 80,
    totalMembers: 6,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Ionicons name="home" size={20} color={Colors.primary} />
            <Text style={styles.logoText}>{BN.appName}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications-outline" size={22} color={Colors.textPrimary} />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>{toBengaliNumber(3)}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/profile')}>
            <Image
              source={{ uri: user?.profile?.profile_image_link || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
      >
        {/* Welcome & View Toggle */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>
            {BN.welcome}, {user?.first_name || 'User'}
          </Text>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              style={[styles.toggleButton, activeView === 'somiti' && styles.toggleButtonActive]}
              onPress={() => setActiveView('somiti')}
            >
              <Text style={[styles.toggleText, activeView === 'somiti' && styles.toggleTextActive]}>
                {BN.somitiView}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, activeView === 'personal' && styles.toggleButtonActive]}
              onPress={() => setActiveView('personal')}
            >
              <Text style={[styles.toggleText, activeView === 'personal' && styles.toggleTextActive]}>
                {BN.personalView}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Member Card */}
        {user && <MemberCard user={user} />}

        {/* Refresh Button */}
        <View style={styles.refreshContainer}>
          <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
            <Ionicons name="refresh" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            title={BN.currentBalance}
            value={stats.currentBalance || stats.current_balance || 0}
            icon="business-outline"
            iconColor={Colors.info}
            iconBgColor="#EEF2FF"
          />
          <StatCard
            title={BN.totalDeposit}
            value={stats.totalDeposit || stats.total_deposit || 0}
            icon="wallet-outline"
            iconColor={Colors.success}
            iconBgColor="#DCFCE7"
          />
          <StatCard
            title={BN.totalWithdrawal}
            value={stats.totalWithdrawal || stats.total_withdrawal || 0}
            icon="trending-down-outline"
            iconColor={Colors.warning}
            iconBgColor="#FEF3C7"
            isCurrency={false}
          />
          <StatCard
            title={BN.totalMembers}
            value={stats.totalMembers || stats.total_members || members.length || 0}
            icon="people-outline"
            iconColor={Colors.primary}
            iconBgColor={Colors.primaryLight}
            isCurrency={false}
          />
        </View>

        {/* Members Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionIndicator} />
            <Text style={styles.sectionTitle}>{BN.members}</Text>
            <View style={styles.memberCountBadge}>
              <Text style={styles.memberCountText}>{toBengaliNumber(members.length || 6)}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/members')}>
            <Text style={styles.seeAllText}>{BN.seeAll} &gt;</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.membersScroll}>
          {(members.length > 0 ? members.slice(0, 5) : [
            { id: 1, first_name: 'saiful', last_name: 'saif', role: 'Somiti-Admin', phone: '1234567898' },
            { id: 2, first_name: 'Habibur', last_name: 'Rahman', role: 'Somiti-Admin', phone: '01753811581' },
            { id: 3, first_name: 'Zibon', last_name: 'Miah', role: 'Member', phone: '01786436638' },
          ]).map((member: any, index) => (
            <TouchableOpacity key={member.id || index} style={styles.memberCard}>
              <View style={styles.memberImageContainer}>
                <Image
                  source={{ uri: member.profile?.profile_image_link || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
                  style={styles.memberImage}
                />
                <View style={styles.onlineIndicator} />
                <View style={styles.memberRoleBadge}>
                  <Ionicons name="shield" size={10} color="white" />
                  <Text style={styles.memberRoleText}>{member.role || member.designation || BN.member}</Text>
                </View>
              </View>
              <Text style={styles.memberName} numberOfLines={1}>
                {member.first_name} {member.last_name?.substring(0, 1)}...
              </Text>
              <Text style={styles.memberPhone}>{member.phone}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <View style={styles.transactionsHeader}>
            <View style={styles.transactionsIcon}>
              <Ionicons name="document-text" size={20} color={Colors.primary} />
            </View>
            <View style={styles.transactionsTitleContainer}>
              <Text style={styles.transactionsTitle}>{BN.recentTransactions}</Text>
              <Text style={styles.transactionsSubtitle}>{BN.lastFiveTransactions}</Text>
            </View>
          </View>

          <View style={styles.transactionsList}>
            {(recentTransactions.length > 0 ? recentTransactions : [
              { id: 1, type: 'deposit', amount: 17000, member_name: 'Habibur Rahman', date: '2026-02-06', collected_by: 'Habibur Rahman Robel' },
              { id: 2, type: 'deposit', amount: 2000, member_name: 'saiful saif', date: '2026-01-01', collected_by: 'Habibur Rahman Robel' },
              { id: 3, type: 'deposit', amount: 2000, member_name: 'saiful saif', date: '2026-02-01', collected_by: 'Habibur Rahman Robel' },
            ]).map((transaction: any, index) => (
              <TransactionItem
                key={transaction.id || index}
                type={transaction.type || 'deposit'}
                amount={transaction.amount}
                memberName={transaction.member_name || transaction.user?.first_name || 'Unknown'}
                date={transaction.date || transaction.created_at}
                collectedBy={transaction.collected_by}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.cardBackground,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 12,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 6,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.error,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  profileButton: {
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 20,
    padding: 2,
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  scrollView: {
    flex: 1,
  },
  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  welcomeText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderRadius: 8,
    padding: 2,
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  toggleButtonActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  toggleTextActive: {
    color: Colors.textLight,
  },
  refreshContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionIndicator: {
    width: 4,
    height: 20,
    backgroundColor: Colors.primary,
    borderRadius: 2,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  memberCountBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  memberCountText: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  membersScroll: {
    paddingLeft: 16,
  },
  memberCard: {
    width: 120,
    marginRight: 12,
    alignItems: 'center',
  },
  memberImageContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  memberImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: Colors.border,
  },
  onlineIndicator: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: 'white',
  },
  memberRoleBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    gap: 4,
  },
  memberRoleText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '500',
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  memberPhone: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  transactionsSection: {
    margin: 16,
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
  },
  transactionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  transactionsIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionsTitleContainer: {
    flex: 1,
  },
  transactionsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  transactionsSubtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  transactionsList: {
    // Container for transaction items
  },
});
