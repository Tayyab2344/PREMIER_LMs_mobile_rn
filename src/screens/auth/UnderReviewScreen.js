import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../config/theme';
import { useAuth } from '../../context/AuthContext';

export const UnderReviewScreen = () => {
  const { logout, loadStoredAuth } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="time-outline" size={56} color={Colors.secondaryGold} />
      </View>

      <Text style={styles.title}>Account Under Review</Text>
      <Text style={styles.description}>
        Your student registration has been submitted successfully. Our administration team is reviewing your profile and credentials.
      </Text>

      <View style={styles.statusBox}>
        <Text style={styles.statusText}>Status: Pending Approval</Text>
      </View>

      <TouchableOpacity style={styles.refreshBtn} onPress={loadStoredAuth} activeOpacity={0.8}>
        <Text style={styles.refreshText}>Check Status</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.7}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgLight,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: `${Colors.secondaryGold}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  statusBox: {
    backgroundColor: `${Colors.secondaryGold}25`,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 28,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.secondaryGold,
  },
  refreshBtn: {
    backgroundColor: Colors.primaryGreen,
    width: '100%',
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  refreshText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  logoutBtn: {
    paddingVertical: 10,
  },
  logoutText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
});
