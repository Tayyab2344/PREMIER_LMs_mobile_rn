import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';

export const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const [showPasswordBox, setShowPasswordBox] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      Alert.alert('Required', 'Please enter current and new password.');
      return;
    }

    try {
      setIsSubmitting(true);
      await authService.changePassword(currentPassword, newPassword);
      Alert.alert('Success', 'Your password has been changed successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setShowPasswordBox(false);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Failed to change password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header Card */}
      <View style={[styles.profileCard, Shadows.card]}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
        </View>
        <Text style={styles.userName}>{user?.name || 'Student Name'}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {user?.isActive ? 'ENROLLED STUDENT' : 'PENDING APPROVAL'}
          </Text>
        </View>
      </View>

      {/* Account Details */}
      <View style={[styles.sectionCard, Shadows.card]}>
        <Text style={styles.sectionTitle}>Account Details</Text>
        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={18} color={Colors.primaryGreen} />
          <Text style={styles.infoLabel}>Phone:</Text>
          <Text style={styles.infoValue}>{user?.phone || 'Not provided'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color={Colors.primaryGreen} />
          <Text style={styles.infoLabel}>City:</Text>
          <Text style={styles.infoValue}>{user?.city || 'Not provided'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="card-outline" size={18} color={Colors.primaryGreen} />
          <Text style={styles.infoLabel}>CNIC:</Text>
          <Text style={styles.infoValue}>{user?.CNIC || 'Not provided'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="person-outline" size={18} color={Colors.primaryGreen} />
          <Text style={styles.infoLabel}>Guardian:</Text>
          <Text style={styles.infoValue}>{user?.guardianName || 'Not provided'}</Text>
        </View>
      </View>

      {/* Security Settings */}
      <View style={[styles.sectionCard, Shadows.card]}>
        <TouchableOpacity
          style={styles.toggleRow}
          onPress={() => setShowPasswordBox(!showPasswordBox)}
        >
          <View style={styles.flexRow}>
            <Ionicons name="key-outline" size={20} color={Colors.primaryGreen} />
            <Text style={styles.toggleTitle}>Change Password</Text>
          </View>
          <Ionicons name={showPasswordBox ? 'chevron-up' : 'chevron-down'} size={20} color={Colors.textSecondary} />
        </TouchableOpacity>

        {showPasswordBox && (
          <View style={styles.passwordForm}>
            <Text style={styles.inputLabel}>Current Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              value={currentPassword}
              onChangeText={setCurrentPassword}
            />

            <Text style={styles.inputLabel}>New Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleChangePassword}
              disabled={isSubmitting}
            >
              <Text style={styles.saveBtnText}>Update Password</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.8}>
        <Ionicons name="log-out-outline" size={20} color="red" />
        <Text style={styles.logoutBtnText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight, padding: 16 },
  profileCard: { backgroundColor: Colors.bgCard, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 16, marginTop: 8 },
  avatarCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primaryGreen, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32, fontWeight: '800', color: Colors.secondaryGold },
  userName: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  userEmail: { fontSize: 13, color: Colors.textSecondary, marginTop: 2, marginBottom: 12 },
  badge: { backgroundColor: `${Colors.primaryGreen}15`, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeText: { fontSize: 11, fontWeight: '800', color: Colors.primaryGreen },
  sectionCard: { backgroundColor: Colors.bgCard, borderRadius: 12, padding: 16, marginBottom: 14 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: Colors.textPrimary, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  infoLabel: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginLeft: 8, width: 80 },
  infoValue: { fontSize: 13, color: Colors.textPrimary, flex: 1, fontWeight: '500' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  flexRow: { flexDirection: 'row', alignItems: 'center' },
  toggleTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginLeft: 8 },
  passwordForm: { marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  inputLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  input: { backgroundColor: Colors.bgLight, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 10 },
  saveBtn: { backgroundColor: Colors.primaryGreen, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  saveBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEE2E2', height: 48, borderRadius: 10, marginBottom: 40 },
  logoutBtnText: { color: 'red', fontWeight: '700', fontSize: 15, marginLeft: 8 },
});
