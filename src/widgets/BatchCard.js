import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../config/theme';

export const BatchCard = ({ batch }) => {
  return (
    <View style={[styles.card, Shadows.card]}>
      <View style={styles.iconBox}>
        <Ionicons name="school-outline" size={24} color={Colors.primaryGreen} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{batch.name}</Text>
        <Text style={styles.courseName}>{batch.courseName || 'Enrolled Course'}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{batch.status.toUpperCase()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: `${Colors.primaryGreen}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  courseName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  badge: {
    backgroundColor: `${Colors.statusCompleted}15`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.statusCompleted,
  },
});
