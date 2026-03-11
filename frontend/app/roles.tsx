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
import Colors from '../src/constants/colors';
import { BN } from '../src/constants/bengali';

interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  memberCount: number;
}

export default function RolesScreen() {
  const roles: Role[] = [
    {
      id: 1,
      name: 'সমিতি-অ্যাডমিন',
      description: 'সমিতির সম্পূর্ণ নিয়ন্ত্রণ',
      permissions: ['সব অনুমতি'],
      memberCount: 2,
    },
    {
      id: 2,
      name: 'মডারেটর',
      description: 'বার্তা ও সদস্য ব্যবস্থাপনা',
      permissions: ['বার্তা দেখা', 'সদস্য দেখা'],
      memberCount: 1,
    },
    {
      id: 3,
      name: 'সদস্য',
      description: 'সাধারণ সদস্য',
      permissions: ['নিজের তথ্য দেখা'],
      memberCount: 3,
    },
  ];

  const renderRole = ({ item }: { item: Role }) => (
    <TouchableOpacity style={styles.roleCard}>
      <View style={styles.roleIcon}>
        <Ionicons name="shield" size={24} color={Colors.primary} />
      </View>
      <View style={styles.roleInfo}>
        <Text style={styles.roleName}>{item.name}</Text>
        <Text style={styles.roleDescription}>{item.description}</Text>
        <View style={styles.permissionTags}>
          {item.permissions.slice(0, 2).map((perm, index) => (
            <View key={index} style={styles.permissionTag}>
              <Text style={styles.permissionText}>{perm}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.memberCount}>
        <Text style={styles.memberCountNumber}>{item.memberCount}</Text>
        <Text style={styles.memberCountLabel}>সদস্য</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.roleManagement,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={24} color={Colors.primary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={roles}
        renderItem={renderRole}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color={Colors.info} />
            <Text style={styles.infoText}>
              ভূমিকা ব্যবস্থাপনার মাধ্যমে সদস্যদের অনুমতি নিয়ন্ত্রণ করুন
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  addButton: { padding: 8 },
  list: { padding: 16 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 10,
  },
  infoText: { flex: 1, fontSize: 13, color: Colors.info, lineHeight: 18 },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  roleIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  roleInfo: { flex: 1 },
  roleName: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  roleDescription: { fontSize: 12, color: Colors.textMuted, marginTop: 2, marginBottom: 8 },
  permissionTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  permissionTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  permissionText: { fontSize: 10, color: Colors.primaryDark },
  memberCount: { alignItems: 'center' },
  memberCountNumber: { fontSize: 20, fontWeight: '700', color: Colors.primary },
  memberCountLabel: { fontSize: 10, color: Colors.textMuted },
});
