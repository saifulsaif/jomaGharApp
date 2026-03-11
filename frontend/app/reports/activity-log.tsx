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

interface Activity {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'login';
}

export default function ActivityLogScreen() {
  const activities: Activity[] = [
    { id: 1, action: 'নতুন জমা এন্ট্রি করেছেন', user: 'Habibur Rahman', timestamp: '2026-02-06T15:30:00', type: 'create' },
    { id: 2, action: 'মিটিং তৈরি করেছেন', user: 'saiful saif', timestamp: '2026-02-05T10:00:00', type: 'create' },
    { id: 3, action: 'প্রোফাইল আপডেট করেছেন', user: 'Zibon Miah', timestamp: '2026-02-04T14:20:00', type: 'update' },
    { id: 4, action: 'লগইন করেছেন', user: 'saiful saif', timestamp: '2026-02-04T09:00:00', type: 'login' },
    { id: 5, action: 'নোটিশ প্রকাশ করেছেন', user: 'Habibur Rahman', timestamp: '2026-02-03T16:45:00', type: 'create' },
  ];

  const getTypeIcon = (type: Activity['type']) => {
    switch (type) {
      case 'create': return { icon: 'add-circle', color: Colors.success };
      case 'update': return { icon: 'pencil', color: Colors.info };
      case 'delete': return { icon: 'trash', color: Colors.error };
      case 'login': return { icon: 'log-in', color: Colors.primary };
    }
  };

  const renderActivity = ({ item }: { item: Activity }) => {
    const typeStyle = getTypeIcon(item.type);
    return (
      <View style={styles.activityCard}>
        <View style={[styles.typeIcon, { backgroundColor: `${typeStyle.color}20` }]}>
          <Ionicons name={typeStyle.icon as any} size={18} color={typeStyle.color} />
        </View>
        <View style={styles.activityInfo}>
          <Text style={styles.activityAction}>{item.action}</Text>
          <View style={styles.activityMeta}>
            <Text style={styles.activityUser}>{item.user}</Text>
            <Text style={styles.activityTime}>
              {new Date(item.timestamp).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        </View>
        <Text style={styles.activityDate}>{formatBengaliDate(item.timestamp)}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: BN.activityLog,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={activities}
        renderItem={renderActivity}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 16 },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityInfo: { flex: 1 },
  activityAction: { fontSize: 14, fontWeight: '500', color: Colors.textPrimary },
  activityMeta: { flexDirection: 'row', gap: 8, marginTop: 4 },
  activityUser: { fontSize: 12, color: Colors.primary },
  activityTime: { fontSize: 12, color: Colors.textMuted },
  activityDate: { fontSize: 11, color: Colors.textMuted },
});
