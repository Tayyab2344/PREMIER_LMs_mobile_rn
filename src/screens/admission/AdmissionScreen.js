import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CoursesContext';
import api from '../../services/apiService';
import { apiConfig } from '../../config/apiConfig';

export const AdmissionScreen = ({ route, navigation }) => {
  const { user } = useAuth();
  const { courses } = useCourses();

  const selectedCourseFromRoute = route.params?.course;
  const [selectedCourse, setSelectedCourse] = useState(selectedCourseFromRoute || courses[0]);
  const [transactionId, setTransactionId] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!selectedCourse) {
      Alert.alert('Required', 'Please select a course.');
      return;
    }

    try {
      setIsLoading(true);
      await api.post(apiConfig.submitAdmission, {
        courseId: selectedCourse.id,
        transactionId,
        notes,
      });

      Alert.alert(
        'Admission Submitted!',
        'Your application has been received. Administration will review payment and activate your enrollment.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (err) {
      Alert.alert('Submission Error', err.response?.data?.message || 'Failed to submit admission.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Online Admission Application</Text>
      <Text style={styles.headerSub}>Complete your details to secure your batch seat</Text>

      {/* Selected Course */}
      <View style={[styles.card, Shadows.card]}>
        <Text style={styles.label}>Selected Course</Text>
        <TouchableOpacity style={styles.coursePicker} activeOpacity={0.8}>
          <Text style={styles.coursePickerText}>{selectedCourse?.name || 'Select a Course'}</Text>
        </TouchableOpacity>

        <View style={styles.feeRow}>
          <Text style={styles.feeLabel}>Course Fee:</Text>
          <Text style={styles.feeValue}>Rs. {selectedCourse?.discountedFee?.toLocaleString() || '0'}</Text>
        </View>
      </View>

      {/* Payment Instructions */}
      <View style={[styles.bankBox, Shadows.card]}>
        <View style={styles.bankHeader}>
          <Ionicons name="card-outline" size={20} color={Colors.primaryGreen} />
          <Text style={styles.bankTitle}>Bank Payment Details</Text>
        </View>
        <Text style={styles.bankInfo}>Bank: Meezan Bank Ltd</Text>
        <Text style={styles.bankInfo}>Account Title: Premier Tax & Law Academy</Text>
        <Text style={styles.bankInfo}>IBAN: PK64MEZN00012345678901</Text>
        <Text style={styles.bankInfo}>Easypaisa / JazzCash: 0300-1234567</Text>
      </View>

      {/* Transaction Form */}
      <View style={[styles.card, Shadows.card]}>
        <Text style={styles.label}>Student Name</Text>
        <TextInput style={[styles.input, styles.disabledInput]} value={user?.name} editable={false} />

        <Text style={styles.label}>Email Address</Text>
        <TextInput style={[styles.input, styles.disabledInput]} value={user?.email} editable={false} />

        <Text style={styles.label}>Payment Transaction ID / Deposit Slip No.</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. TRX12345678"
          value={transactionId}
          onChangeText={setTransactionId}
        />

        <Text style={styles.label}>Additional Notes (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Payment date, branch code, etc."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={[styles.submitBtn, Shadows.button]} onPress={handleSubmit} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.submitBtnText}>Submit Application</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight, padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginTop: 8 },
  headerSub: { fontSize: 13, color: Colors.textSecondary, marginBottom: 16 },
  card: { backgroundColor: Colors.bgCard, borderRadius: 12, padding: 16, marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4, marginTop: 8 },
  coursePicker: { backgroundColor: Colors.bgLight, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: 8, padding: 12, marginBottom: 8 },
  coursePickerText: { fontSize: 14, fontWeight: '700', color: Colors.primaryGreen },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  feeLabel: { fontSize: 13, color: Colors.textSecondary },
  feeValue: { fontSize: 14, fontWeight: '800', color: Colors.primaryGreen },
  bankBox: { backgroundColor: `${Colors.primaryGreen}10`, borderWidth: 1, borderColor: `${Colors.primaryGreen}30`, borderRadius: 12, padding: 16, marginBottom: 16 },
  bankHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  bankTitle: { fontSize: 14, fontWeight: '800', color: Colors.primaryGreen, marginLeft: 8 },
  bankInfo: { fontSize: 12, color: Colors.textPrimary, marginBottom: 2 },
  input: { backgroundColor: Colors.bgLight, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: Colors.textPrimary },
  disabledInput: { backgroundColor: '#ECECEC' },
  textArea: { height: 70, textAlignVertical: 'top' },
  submitBtn: { backgroundColor: Colors.primaryGreen, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  submitBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
