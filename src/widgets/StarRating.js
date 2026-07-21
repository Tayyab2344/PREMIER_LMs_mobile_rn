import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/theme';

export const StarRating = ({ rating = 5.0, count }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="star" size={14} color={Colors.secondaryGold} />
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
      {count !== undefined && <Text style={styles.countText}>({count})</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginLeft: 4,
  },
  countText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginLeft: 2,
  },
});
