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

interface Rule {
  id: number;
  title: string;
  content: string;
}

export default function RulesScreen() {
  const rules: Rule[] = [
    {
      id: 1,
      title: 'মাসিক জমা',
      content: 'প্রতি মাসের ১০ তারিখের মধ্যে মাসিক জমা প্রদান করতে হবে। বিলম্বে জমা দিলে জরিমানা প্রযোজ্য।',
    },
    {
      id: 2,
      title: 'উত্তোলন নীতি',
      content: 'উত্তোলনের জন্য কমপক্ষে ৭ দিন আগে আবেদন করতে হবে। জরুরি প্রয়োজনে তাৎক্ষণিক উত্তোলন করা যাবে।',
    },
    {
      id: 3,
      title: 'সভায় উপস্থিতি',
      content: 'মাসিক সভায় সকল সদস্যের উপস্থিতি বাঞ্ছনীয়। পরপর ৩ বার অনুপস্থিত থাকলে জরিমানা প্রযোজ্য।',
    },
    {
      id: 4,
      title: 'সদস্যপদ বাতিল',
      content: 'সদস্যপদ বাতিল করতে হলে ১ মাস আগে লিখিতভাবে জানাতে হবে। বকেয়া থাকলে সদস্যপদ বাতিল হবে না।',
    },
    {
      id: 5,
      title: 'লাভাংশ বন্টন',
      content: 'বছর শেষে সমিতির লাভ সকল সক্রিয় সদস্যদের মধ্যে সমানভাবে বন্টন করা হবে।',
    },
  ];

  const renderRule = ({ item, index }: { item: Rule; index: number }) => (
    <View style={styles.ruleCard}>
      <View style={styles.ruleNumber}>
        <Text style={styles.ruleNumberText}>{index + 1}</Text>
      </View>
      <View style={styles.ruleContent}>
        <Text style={styles.ruleTitle}>{item.title}</Text>
        <Text style={styles.ruleDescription}>{item.content}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: BN.rulesAndRegulations,
          headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={rules}
        renderItem={renderRule}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerCard}>
            <Ionicons name="document-text" size={32} color={Colors.primary} />
            <Text style={styles.headerTitle}>সমিতির নিয়মাবলী</Text>
            <Text style={styles.headerSubtitle}>
              সকল সদস্যকে এই নিয়মগুলো মেনে চলতে হবে
            </Text>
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
  list: {
    padding: 16,
  },
  headerCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primaryDark,
    marginTop: 12,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  ruleCard: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  ruleNumber: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  ruleNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textLight,
  },
  ruleContent: {
    flex: 1,
  },
  ruleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  ruleDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
