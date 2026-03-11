import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../src/constants/colors';
import { BN, formatBengaliDate, toBengaliNumber } from '../../src/constants/bengali';
import apiService from '../../src/services/api';

interface Meeting {
  id: number;
  title: string;
  description?: string;
  type: 'online' | 'physical';
  date: string;
  time: string;
  location?: string;
  meeting_link?: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export default function MeetingsScreen() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    setLoading(true);
    try {
      const response = await apiService.getMeetings();
      setMeetings(response?.data || response || []);
    } catch (error) {
      // Mock data
      setMeetings([
        {
          id: 1,
          title: 'Monthly meeting of February',
          type: 'online',
          date: '2026-02-27',
          time: '01:00 AM',
          meeting_link: 'https://meet.google.com/abc-defg-hij',
          status: 'upcoming',
        },
        {
          id: 2,
          title: 'Next meeting',
          type: 'physical',
          date: '2026-02-16',
          time: '01:00 AM',
          location: 'কমিউনিটি সেন্টার, ধানমন্ডি',
          status: 'upcoming',
        },
        {
          id: 3,
          title: 'New meeting',
          type: 'online',
          date: '2026-02-16',
          time: '01:00 AM',
          meeting_link: 'https://meet.google.com/xyz-uvwx-yz',
          status: 'upcoming',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMeetings();
    setRefreshing(false);
  };

  const handleJoinMeeting = (meeting: Meeting) => {
    if (meeting.type === 'online' && meeting.meeting_link) {
      Linking.openURL(meeting.meeting_link).catch(() => {
        Alert.alert('ত্রুটি', 'মিটিং লিংক খুলতে সমস্যা হয়েছে');
      });
    } else if (meeting.type === 'physical' && meeting.location) {
      // Open maps with location
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.location)}`;
      Linking.openURL(url).catch(() => {
        Alert.alert('মিটিং স্থান', meeting.location || '');
      });
    }
  };

  const renderMeeting = ({ item, index }: { item: Meeting; index: number }) => {
    const isOnline = item.type === 'online';
    const isFirst = index === 0;

    return (
      <View style={[styles.meetingCard, isFirst && styles.firstMeetingCard]}>
        {isFirst && (
          <View style={styles.nextMeetingBadge}>
            <Text style={styles.nextMeetingText}>{BN.nextMeeting}</Text>
          </View>
        )}
        
        <View style={styles.meetingContent}>
          <View style={[styles.meetingIcon, isOnline ? styles.onlineIcon : styles.physicalIcon]}>
            <Ionicons
              name={isOnline ? 'videocam' : 'location'}
              size={20}
              color="white"
            />
          </View>
          
          <View style={styles.meetingDetails}>
            <Text style={styles.meetingTitle}>{item.title}</Text>
            <View style={styles.meetingMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="calendar-outline" size={14} color={Colors.textMuted} />
                <Text style={styles.metaText}>{formatBengaliDate(item.date)}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
                <Text style={styles.metaText}>{item.time}</Text>
              </View>
            </View>
            
            {isOnline && item.meeting_link && (
              <TouchableOpacity
                style={styles.joinButton}
                onPress={() => handleJoinMeeting(item)}
              >
                <Ionicons name="videocam" size={16} color={Colors.primary} />
                <Text style={styles.joinButtonText}>{BN.joinMeeting}</Text>
              </TouchableOpacity>
            )}
            
            {!isOnline && item.location && (
              <TouchableOpacity
                style={styles.locationButton}
                onPress={() => handleJoinMeeting(item)}
              >
                <Ionicons name="location" size={16} color={Colors.primary} />
                <Text style={styles.locationText} numberOfLines={1}>{item.location}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{BN.upcoming.toUpperCase()}</Text>
        </View>
      </View>
    );
  };

  const upcomingCount = meetings.filter((m) => m.status === 'upcoming').length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="calendar" size={24} color={Colors.primary} />
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{BN.upcomingMeetings}</Text>
          <Text style={styles.headerSubtitle}>
            {toBengaliNumber(upcomingCount)} টি {BN.upcoming}
          </Text>
        </View>
        <TouchableOpacity style={styles.addMeetingButton}>
          <Ionicons name="add" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Meetings List */}
      <FlatList
        data={meetings}
        renderItem={renderMeeting}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.meetingsList}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color={Colors.textMuted} />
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.cardBackground,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  addMeetingButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  meetingsList: {
    padding: 16,
  },
  meetingCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  firstMeetingCard: {
    borderLeftColor: Colors.success,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  nextMeetingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  nextMeetingText: {
    fontSize: 11,
    color: Colors.warning,
    fontWeight: '600',
  },
  meetingContent: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  meetingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  onlineIcon: {
    backgroundColor: Colors.success,
  },
  physicalIcon: {
    backgroundColor: Colors.primary,
  },
  meetingDetails: {
    flex: 1,
  },
  meetingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  meetingMeta: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 8,
  },
  joinButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    fontSize: 13,
    color: Colors.primary,
    flex: 1,
  },
  statusBadge: {
    alignSelf: 'flex-end',
  },
  statusText: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '600',
    letterSpacing: 0.5,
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
