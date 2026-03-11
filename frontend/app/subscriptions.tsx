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
import { BN, formatBengaliCurrency } from '../src/constants/bengali';

interface Subscription {
  id: number;
  name: string;
  price: number;
  period: string;
  features: string[];
  isActive: boolean;
  isPopular?: boolean;
}

export default function SubscriptionsScreen() {
  const subscriptions: Subscription[] = [
    {
      id: 1,
      name: 'ফ্রি',
      price: 0,
      period: 'সবসময়',
      features: ['৫ জন সদস্য', 'মৌলিক রিপোর্ট'],
      isActive: false,
    },
    {
      id: 2,
      name: 'স্ট্যান্ডার্ড',
      price: 99,
      period: 'মাস',
      features: ['২০ জন সদস্য', 'সব রিপোর্ট', 'বার্তা'],
      isActive: true,
      isPopular: true,
    },
    {
      id: 3,
      name: 'প্রিমিয়াম',
      price: 299,
      period: 'মাস',
      features: ['অসীম সদস্য', 'সব ফিচার', 'অগ্রাধিকার সাপোর্ট'],
      isActive: false,
    },
  ];

  const renderSubscription = ({ item }: { item: Subscription }) => (
    <View style={[styles.subscriptionCard, item.isActive && styles.activeCard]}>
      {item.isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>জনপ্রিয়</Text>
        </View>
      )}
      <Text style={styles.planName}>{item.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{item.price === 0 ? 'ফ্রি' : formatBengaliCurrency(item.price)}</Text>
        {item.price > 0 && <Text style={styles.period}>/{item.period}</Text>}
      </View>
      <View style={styles.featuresList}>
        {item.features.map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity
        style={[styles.subscribeButton, item.isActive && styles.activeButton]}
      >
        <Text style={[styles.subscribeText, item.isActive && styles.activeButtonText]}>
          {item.isActive ? 'বর্তমান প্ল্যান' : 'নির্বাচন করুন'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.subscriptions,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={subscriptions}
        renderItem={renderSubscription}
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
  subscriptionCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCard: {
    borderColor: Colors.primary,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 16,
    backgroundColor: Colors.warning,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  popularText: { fontSize: 11, fontWeight: '600', color: Colors.textLight },
  planName: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 16 },
  price: { fontSize: 32, fontWeight: '700', color: Colors.primary },
  period: { fontSize: 14, color: Colors.textMuted, marginLeft: 4 },
  featuresList: { marginBottom: 16 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  featureText: { fontSize: 14, color: Colors.textSecondary },
  subscribeButton: {
    backgroundColor: Colors.primaryLight,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  activeButton: { backgroundColor: Colors.primary },
  subscribeText: { fontSize: 15, fontWeight: '600', color: Colors.primary },
  activeButtonText: { color: Colors.textLight },
});
