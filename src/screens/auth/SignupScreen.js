import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { useAuth } from '../../context/AuthContext';

export const SignupScreen = ({ navigation }) => {
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    CNIC: '',
    guardianName: '',
    guardianPhone: '',
    collegeName: '',
    degree: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.phone || !form.password) {
      Alert.alert('Required Fields', 'Please fill in Name, Email, Phone, and Password.');
      return;
    }

    try {
      setIsLoading(true);
      await signup(form);
    } catch (err) {
      Alert.alert('Registration Error', err.message || 'Failed to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Register as an LMS Student</Text>

        <View style={[styles.card, Shadows.card]}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput style={styles.input} placeholder="John Doe" value={form.name} onChangeText={(v) => updateField('name', v)} />

          <Text style={styles.label}>Email Address *</Text>
          <TextInput style={styles.input} placeholder="student@example.com" keyboardType="email-address" autoCapitalize="none" value={form.email} onChangeText={(v) => updateField('email', v)} />

          <Text style={styles.label}>Phone Number *</Text>
          <TextInput style={styles.input} placeholder="03001234567" keyboardType="phone-pad" value={form.phone} onChangeText={(v) => updateField('phone', v)} />

          <Text style={styles.label}>City</Text>
          <TextInput style={styles.input} placeholder="Lahore, Karachi..." value={form.city} onChangeText={(v) => updateField('city', v)} />

          <Text style={styles.label}>Password *</Text>
          <TextInput style={styles.input} placeholder="••••••••" secureTextEntry value={form.password} onChangeText={(v) => updateField('password', v)} />

          <Text style={styles.label}>CNIC / B-Form</Text>
          <TextInput style={styles.input} placeholder="35202-0000000-0" value={form.CNIC} onChangeText={(v) => updateField('CNIC', v)} />

          <Text style={styles.label}>Guardian Name</Text>
          <TextInput style={styles.input} placeholder="Father/Guardian Name" value={form.guardianName} onChangeText={(v) => updateField('guardianName', v)} />

          <Text style={styles.label}>Guardian Phone</Text>
          <TextInput style={styles.input} placeholder="03007654321" keyboardType="phone-pad" value={form.guardianPhone} onChangeText={(v) => updateField('guardianPhone', v)} />

          <TouchableOpacity style={[styles.button, Shadows.button]} onPress={handleSignup} disabled={isLoading}>
            {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Submit Registration</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.bgLight },
  container: { padding: 20, paddingTop: 40 },
  backBtn: { marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: 20 },
  card: { backgroundColor: Colors.bgCard, borderRadius: 16, padding: 20, marginBottom: 30 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 4, marginTop: 10 },
  input: { backgroundColor: Colors.bgLight, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: Colors.textPrimary },
  button: { backgroundColor: Colors.primaryGreen, borderRadius: 10, height: 48, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});
