import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../src/constants/colors';
import { BN, formatBengaliDate } from '../src/constants/bengali';
import { useAuthStore } from '../src/store/authStore';
import MemberCard from '../src/components/dashboard/MemberCard';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      BN.logout,
      'আপনি কি লগআউট করতে চান?',
      [
        { text: BN.cancel, style: 'cancel' },
        {
          text: BN.logout,
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const profileItems = [
    { icon: 'mail-outline', label: BN.email, value: user?.email || '-' },
    { icon: 'call-outline', label: BN.phone, value: user?.phone || '-' },
    { icon: 'shield-outline', label: 'ভূমিকা', value: user?.role || BN.member },
    { icon: 'business-outline', label: 'সমিতি আইডি', value: user?.somiti_id || '-' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.profile,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)} style={{ marginLeft: 16 }}>
              <Ionicons name={isEditing ? 'checkmark' : 'create-outline'} size={24} color={Colors.primary} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: user?.profile?.profile_image_link || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user?.first_name} {user?.last_name}</Text>
          <Text style={styles.userRole}>{user?.role || BN.member}</Text>
        </View>

        {/* Member Card */}
        {user && (
          <View style={styles.cardSection}>
            <MemberCard user={user} />
          </View>
        )}

        {/* Profile Details */}
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>ব্যক্তিগত তথ্য</Text>
          <View style={styles.detailsCard}>
            {profileItems.map((item, index) => (
              <View
                key={index}
                style={[styles.detailItem, index === profileItems.length - 1 && styles.lastDetailItem]}
              >
                <View style={styles.detailIcon}>
                  <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
                </View>
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <Text style={styles.detailValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="key-outline" size={20} color={Colors.primary} />
            <Text style={styles.actionText}>পাসওয়ার্ড পরিবর্তন</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="notifications-outline" size={20} color={Colors.primary} />
            <Text style={styles.actionText}>নোটিফিকেশন সেটিংস</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.logoutAction]} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color={Colors.error} />
            <Text style={[styles.actionText, styles.logoutText]}>{BN.logout}</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.error} />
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
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: Colors.cardBackground,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: Colors.border,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  cardSection: {
    marginTop: 16,
  },
  detailsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  detailsCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    overflow: 'hidden',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  lastDetailItem: {
    borderBottomWidth: 0,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  actionsSection: {
    padding: 16,
    paddingTop: 0,
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    padding: 16,
    borderRadius: 14,
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    marginLeft: 14,
  },
  logoutAction: {
    backgroundColor: '#FEE2E2',
  },
  logoutText: {
    color: Colors.error,
  },
});
