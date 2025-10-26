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

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, isDarkMode } = useStore();

  const handleSignup = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    login(email, password);
    setLoading(false);
    router.replace('/(tabs)');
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
          <Text style={styles.title}>Create Account</Text>
          <Text style={[styles.subtitle, isDarkMode && styles.textDark]}>
            Sign up to get started
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200)} style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={[styles.label, isDarkMode && styles.textDark]}>
              Full Name
            </Text>
            <View style={[styles.inputWrapper, isDarkMode && styles.inputDark]}>
              <Ionicons name="person-outline" size={20} color="#6C757D" />
              <TextInput
                style={[styles.input, isDarkMode && styles.textDark]}
                placeholder="Enter your name"
                placeholderTextColor="#6C757D"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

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

          <View style={styles.inputContainer}>
            <Text style={[styles.label, isDarkMode && styles.textDark]}>
              Phone
            </Text>
            <View style={[styles.inputWrapper, isDarkMode && styles.inputDark]}>
              <Ionicons name="call-outline" size={20} color="#6C757D" />
              <TextInput
                style={[styles.input, isDarkMode && styles.textDark]}
                placeholder="Enter your phone"
                placeholderTextColor="#6C757D"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, isDarkMode && styles.textDark]}>
              Password
            </Text>
            <View style={[styles.inputWrapper, isDarkMode && styles.inputDark]}>
              <Ionicons name="lock-closed-outline" size={20} color="#6C757D" />
              <TextInput
                style={[styles.input, isDarkMode && styles.textDark]}
                placeholder="Create password"
                placeholderTextColor="#6C757D"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#6C757D"
                />
              </Pressable>
            </View>
          </View>

          <Button
            title="Sign Up"
            onPress={handleSignup}
            loading={loading}
            fullWidth
          />

          <View style={styles.loginContainer}>
            <Text style={[styles.loginText, isDarkMode && styles.textDark]}>
              Already have an account?{' '}
            </Text>
            <Pressable onPress={() => router.back()}>
              <Text style={styles.loginLink}>Login</Text>
            </Pressable>
          </View>
        </Animated.View>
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
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FF1493',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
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
  textDark: {
    color: '#FFF',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#6C757D',
  },
  loginLink: {
    fontSize: 14,
    color: '#FF1493',
    fontWeight: '700',
  },
});
