import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../src/constants/colors';
import { BN } from '../../src/constants/bengali';
import Button from '../../src/components/common/Button';
import apiService from '../../src/services/api';

export default function RegisterScreen() {
  const [step, setStep] = useState(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateStep1 = () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('ত্রুটি', 'প্রথম ও শেষ নাম দিন');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!email.trim() || !phone.trim()) {
      Alert.alert('ত্রুটি', 'ইমেইল ও ফোন নম্বর দিন');
      return false;
    }
    if (!email.includes('@')) {
      Alert.alert('ত্রুটি', 'সঠিক ইমেইল দিন');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const handleRegister = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('ত্রুটি', 'পাসওয়ার্ড দিন');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('ত্রুটি', 'পাসওয়ার্ড মিলছে না');
      return;
    }

    if (password.length < 6) {
      Alert.alert('ত্রুটি', 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
      return;
    }

    setIsLoading(true);
    try {
      await apiService.register({
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        password,
        password_confirmation: confirmPassword,
      });
      Alert.alert('সফল', 'নিবন্ধন সফল হয়েছে। অনুগ্রহ করে লগইন করুন।', [
        { text: 'লগইন', onPress: () => router.replace('/(auth)/login') },
      ]);
    } catch (error: any) {
      const message = error.response?.data?.message || 'নিবন্ধন ব্যর্থ হয়েছে';
      Alert.alert('ত্রুটি', message);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[1, 2, 3].map((s) => (
        <View key={s} style={styles.stepRow}>
          <View style={[styles.stepCircle, step >= s && styles.stepCircleActive]}>
            {step > s ? (
              <Ionicons name="checkmark" size={16} color="white" />
            ) : (
              <Text style={[styles.stepNumber, step >= s && styles.stepNumberActive]}>{s}</Text>
            )}
          </View>
          {s < 3 && <View style={[styles.stepLine, step > s && styles.stepLineActive]} />}
        </View>
      ))}
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>ব্যক্তিগত তথ্য</Text>
      <Text style={styles.stepSubtitle}>আপনার নাম দিন</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>প্রথম নাম</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="আপনার প্রথম নাম"
            placeholderTextColor={Colors.textMuted}
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>শেষ নাম</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="আপনার শেষ নাম"
            placeholderTextColor={Colors.textMuted}
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>যোগাযোগ</Text>
      <Text style={styles.stepSubtitle}>আপনার যোগাযোগের তথ্য দিন</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>ইমেইল</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="email@example.com"
            placeholderTextColor={Colors.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>ফোন নম্বর</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="call-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="01XXXXXXXXX"
            placeholderTextColor={Colors.textMuted}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>নিরাপত্তা</Text>
      <Text style={styles.stepSubtitle}>একটি শক্তিশালী পাসওয়ার্ড দিন</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>পাসওয়ার্ড</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="কমপক্ষে ৬ অক্ষর"
            placeholderTextColor={Colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>পাসওয়ার্ড নিশ্চিত করুন</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color={Colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="আবার পাসওয়ার্ড দিন"
            placeholderTextColor={Colors.textMuted}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
          />
        </View>
      </View>

      {/* Password Strength Indicator */}
      <View style={styles.passwordStrength}>
        <View style={[styles.strengthBar, password.length >= 2 && styles.strengthBarWeak]} />
        <View style={[styles.strengthBar, password.length >= 4 && styles.strengthBarMedium]} />
        <View style={[styles.strengthBar, password.length >= 6 && styles.strengthBarStrong]} />
        <View style={[styles.strengthBar, password.length >= 8 && styles.strengthBarVeryStrong]} />
      </View>
      <Text style={styles.strengthText}>
        {password.length === 0 ? '' : 
         password.length < 4 ? 'দুর্বল' : 
         password.length < 6 ? 'মাঝারি' : 
         password.length < 8 ? 'ভালো' : 'শক্তিশালী'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Image
                source={require('../../assets/logo.png')}
                style={styles.headerLogo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.headerRight} />
          </View>

          {/* Title */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{BN.register}</Text>
            <Text style={styles.subtitle}>জমাঘরে আপনাকে স্বাগতম</Text>
          </View>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Form Card */}
          <View style={styles.formCard}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              {step < 3 ? (
                <Button
                  title="পরবর্তী"
                  onPress={handleNext}
                  style={styles.nextButton}
                  size="large"
                />
              ) : (
                <Button
                  title="নিবন্ধন সম্পন্ন করুন"
                  onPress={handleRegister}
                  loading={isLoading}
                  style={styles.nextButton}
                  size="large"
                />
              )}
            </View>
          </View>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>{BN.alreadyHaveAccount} </Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
              <Text style={styles.loginLink}>{BN.login}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  headerRight: {
    width: 44,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: Colors.primary,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  stepNumberActive: {
    color: Colors.textLight,
  },
  stepLine: {
    width: 40,
    height: 3,
    backgroundColor: Colors.border,
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: Colors.primary,
  },
  formCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  stepContent: {
    marginBottom: 24,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  inputIcon: {
    marginLeft: 14,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  eyeButton: {
    padding: 14,
  },
  passwordStrength: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
  },
  strengthBarWeak: {
    backgroundColor: Colors.error,
  },
  strengthBarMedium: {
    backgroundColor: Colors.warning,
  },
  strengthBarStrong: {
    backgroundColor: Colors.success,
  },
  strengthBarVeryStrong: {
    backgroundColor: Colors.primary,
  },
  strengthText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 8,
  },
  nextButton: {
    borderRadius: 14,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  loginText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  loginLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
