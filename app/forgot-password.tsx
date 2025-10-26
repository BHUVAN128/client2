import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { useStore } from '../src/store/useStore';
import { Button } from '../src/components/Button';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { isDarkMode } = useStore();

  const handleResetPassword = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSent(true);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, isDarkMode && styles.containerDark]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#FF1493" />
        </Pressable>

        <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed-outline" size={48} color="#FF1493" />
          </View>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={[styles.subtitle, isDarkMode && styles.textDark]}>
            {sent
              ? 'Check your email for reset instructions'
              : 'Enter your email to reset your password'}
          </Text>
        </Animated.View>

        {!sent ? (
          <Animated.View entering={FadeInDown.delay(200)} style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, isDarkMode && styles.textDark]}>
                Email
              </Text>
              <View style={[styles.inputWrapper, isDarkMode && styles.inputDark]}>
                <Ionicons name="mail-outline" size={20} color="#6C757D" />
                <TextInput
                  style={[styles.input, isDarkMode && styles.textDark]}
                  placeholder="Enter your email"
                  placeholderTextColor="#6C757D"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <Button
              title="Reset Password"
              onPress={handleResetPassword}
              loading={loading}
              fullWidth
            />
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInDown.delay(200)} style={styles.successContainer}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={80} color="#28A745" />
            </View>
            <Button
              title="Back to Login"
              onPress={() => router.back()}
              fullWidth
            />
          </Animated.View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  backButton: {
    marginTop: 40,
    marginBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF1493',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  textDark: {
    color: '#B0B0B0',
  },
  form: {
    gap: 24,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#DEE2E6',
    gap: 12,
  },
  inputDark: {
    backgroundColor: '#1E1E1E',
    borderColor: '#333',
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#212529',
  },
  successContainer: {
    alignItems: 'center',
    gap: 32,
  },
  successIcon: {
    marginBottom: 16,
  },
});
