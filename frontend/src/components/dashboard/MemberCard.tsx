import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import Colors from '../../constants/colors';
import { BN, formatBengaliDate } from '../../constants/bengali';

interface MemberCardProps {
  user: {
    id: number;
    first_name: string;
    last_name: string;
    role: string;
    designation?: string | null;
    somiti_id?: number | null;
    profile?: {
      profile_image_link?: string;
    };
  };
  somiti?: {
    name: string;
    logo?: string;
  };
  memberCode?: string;
  joinDate?: string;
}

export const MemberCard: React.FC<MemberCardProps> = ({
  user,
  somiti,
  memberCode,
  joinDate,
}) => {
  const fullName = `${user.first_name} ${user.last_name}`;
  const role = user.designation || user.role || BN.member;
  const code = memberCode || `JG-${new Date().getFullYear()}-${String(user.id).padStart(4, '0')}`;
  const date = joinDate ? formatBengaliDate(joinDate) : formatBengaliDate(new Date());
  
  return (
    <LinearGradient
      colors={[Colors.memberCardStart, Colors.memberCardEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.somitiInfo}>
          <View style={styles.somitiLogo}>
            <Image
              source={{ uri: somiti?.logo || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
              style={styles.logoImage}
            />
          </View>
          <Text style={styles.somitiName}>
            {somiti?.name || 'জমাঘর সমিতি'}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>{BN.memberIdCard}</Text>
          <View style={styles.activeBadge}>
            <Text style={styles.activeText}>{BN.active}</Text>
          </View>
        </View>
      </View>

      {/* User Info */}
      <View style={styles.userSection}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: user.profile?.profile_image_link || 'https://admin.jomaghar.com/storage/profile-images/user.png' }}
            style={styles.avatar}
          />
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{fullName}</Text>
          <Text style={styles.userRole}>{role}</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.codeSection}>
          <Text style={styles.memberCode}>{code}</Text>
          <Text style={styles.joinDate}>📅 {date}</Text>
        </View>
        <View style={styles.qrContainer}>
          <QRCode
            value={code}
            size={70}
            backgroundColor="white"
            color={Colors.primaryDark}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  somitiInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  somitiLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  somitiName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 10,
    flex: 1,
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginBottom: 4,
  },
  activeBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: 'white',
    padding: 3,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  userDetails: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  userRole: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  codeSection: {
    flex: 1,
  },
  memberCode: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },
  joinDate: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  qrContainer: {
    backgroundColor: 'white',
    padding: 6,
    borderRadius: 8,
  },
});

export default MemberCard;
