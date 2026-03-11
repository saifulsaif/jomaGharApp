import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import { BN, formatBengaliCurrency, formatBengaliDate } from '../../constants/bengali';

interface TransactionItemProps {
  type: 'deposit' | 'withdrawal';
  amount: number;
  description?: string;
  memberName: string;
  date: string;
  collectedBy?: string;
  verified?: boolean;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  type,
  amount,
  description,
  memberName,
  date,
  collectedBy,
  verified = true,
}) => {
  const isDeposit = type === 'deposit';
  const amountColor = isDeposit ? Colors.deposit : Colors.withdrawal;
  const amountPrefix = isDeposit ? '+' : '-';

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: isDeposit ? Colors.accentLight : '#FEE2E2' }]}>
        <Ionicons
          name={isDeposit ? 'arrow-down' : 'arrow-up'}
          size={20}
          color={amountColor}
        />
      </View>
      
      <View style={styles.details}>
        <Text style={styles.title}>
          {description || (isDeposit ? BN.monthlyDeposit : BN.withdrawal)}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.memberName}>{memberName}</Text>
          <Text style={styles.date}>{formatBengaliDate(date)}</Text>
          {verified && (
            <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
          )}
        </View>
      </View>

      <View style={styles.amountSection}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {amountPrefix}{formatBengaliCurrency(amount)}
        </Text>
        {collectedBy && (
          <View style={styles.collectedBy}>
            <Text style={styles.collectedByLabel}>{BN.via}</Text>
            <Text style={styles.collectedByName}>{collectedBy}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  memberName: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  date: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  amountSection: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
  collectedBy: {
    marginTop: 4,
    alignItems: 'flex-end',
  },
  collectedByLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  collectedByName: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: '500',
  },
});

export default TransactionItem;
