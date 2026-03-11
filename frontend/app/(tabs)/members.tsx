import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Colors from '../../src/constants/colors';
import { BN, toBengaliNumber } from '../../src/constants/bengali';
import apiService from '../../src/services/api';

interface Member {
  id: number;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  role: string;
  designation?: string;
  profile?: {
    profile_image_link?: string;
  };
  is_online?: boolean;
}

export default function MembersScreen() {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = members.filter(
        (member) =>
          `${member.first_name} ${member.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.phone.includes(searchQuery)
      );
      setFilteredMembers(filtered);
    } else {
      setFilteredMembers(members);
    }
  }, [searchQuery, members]);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const response = await apiService.getMembers();
      const data = response?.data || response || [];
      setMembers(data);
      setFilteredMembers(data);
    } catch (error) {
      // Mock data
      const mockMembers = [
        { id: 1, first_name: 'saiful', last_name: 'saif', phone: '1234567898', role: 'Somiti-Admin', is_online: true },
        { id: 2, first_name: 'Habibur Rahman', last_name: 'Robel', phone: '01753811581', role: 'Somiti-Admin', is_online: true },
        { id: 3, first_name: 'Zibon', last_name: 'Miah', phone: '01786436638', role: 'Member', is_online: true },
        { id: 4, first_name: 'ফাতেমা', last_name: 'খাতুন', phone: '01987654321', role: 'Member', is_online: false },
        { id: 5, first_name: 'করিম', last_name: 'উদ্দিন', phone: '01555123456', role: 'Member', is_online: false },
        { id: 6, first_name: 'রহিম', last_name: 'মিয়া', phone: '01777889900', role: 'Moderator', is_online: true },
      ];
      setMembers(mockMembers);
      setFilteredMembers(mockMembers);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMembers();
    setRefreshing(false);
  };

  const getRoleBadgeStyle = (role: string) => {
    switch (role.toLowerCase()) {
      case 'somiti-admin':
      case 'admin':
        return { backgroundColor: Colors.info, icon: 'shield' as const };
      case 'moderator':
        return { backgroundColor: Colors.warning, icon: 'star' as const };
      default:
        return { backgroundColor: Colors.textMuted, icon: 'person' as const };
    }
  };

  const renderMember = ({ item }: { item: Member }) => {
    const roleStyle = getRoleBadgeStyle(item.role || 'member');
    return (
      <TouchableOpacity
        style={styles.memberCard}
        onPress={() => router.push(`/member/${item.id}`)}
      >
        <View style={styles.memberImageContainer}>
          <Image
            source={{ uri: item.profile?.profile_image_link || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
            style={styles.memberImage}
          />
          {item.is_online && <View style={styles.onlineIndicator} />}
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>
            {item.first_name} {item.last_name}
          </Text>
          <Text style={styles.memberPhone}>{item.phone}</Text>
          <View style={[styles.roleBadge, { backgroundColor: roleStyle.backgroundColor }]}>
            <Ionicons name={roleStyle.icon} size={10} color="white" />
            <Text style={styles.roleText}>{item.role || item.designation || BN.member}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={18} color={Colors.primary} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <View style={styles.sectionIndicator} />
          <Text style={styles.headerTitle}>{BN.members}</Text>
          <View style={styles.memberCountBadge}>
            <Text style={styles.memberCountText}>{toBengaliNumber(filteredMembers.length)}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="person-add" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="সদস্য অনুসন্ধান করুন..."
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Members List */}
      <FlatList
        data={filteredMembers}
        renderItem={renderMember}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.membersList}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color={Colors.textMuted} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.cardBackground,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionIndicator: {
    width: 4,
    height: 24,
    backgroundColor: Colors.primary,
    borderRadius: 2,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  memberCountBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  memberCountText: {
    fontSize: 14,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  addButton: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    marginLeft: 10,
  },
  membersList: {
    padding: 16,
  },
  memberCard: {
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
  memberImageContainer: {
    position: 'relative',
  },
  memberImage: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.border,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: 'white',
  },
  memberInfo: {
    flex: 1,
    marginLeft: 14,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  memberPhone: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 6,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  roleText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '500',
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textMuted,
    marginTop: 12,
  },
});
