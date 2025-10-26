import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme } = useStore();

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#212529" />
        </Pressable>
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Preferences
          </Text>

          <View style={[styles.settingItem, isDarkMode && styles.settingItemDark]}>
            <View style={styles.settingInfo}>
              <Ionicons name="moon" size={24} color="#FF1493" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                  Dark Mode
                </Text>
                <Text style={styles.settingDescription}>
                  Switch between light and dark theme
                </Text>
              </View>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: '#DEE2E6', true: '#FF1493' }}
              thumbColor="#FFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Support
          </Text>

          <Pressable style={[styles.settingItem, isDarkMode && styles.settingItemDark]}>
            <View style={styles.settingInfo}>
              <Ionicons name="help-circle" size={24} color="#9D4EDD" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                  Help & Support
                </Text>
                <Text style={styles.settingDescription}>
                  Get help with your orders
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </Pressable>

          <Pressable style={[styles.settingItem, isDarkMode && styles.settingItemDark]}>
            <View style={styles.settingInfo}>
              <Ionicons name="information-circle" size={24} color="#10B981" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                  About
                </Text>
                <Text style={styles.settingDescription}>
                  App version and information
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Legal
          </Text>

          <Pressable style={[styles.settingItem, isDarkMode && styles.settingItemDark]}>
            <View style={styles.settingInfo}>
              <Ionicons name="document-text" size={24} color="#F59E0B" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                  Terms & Conditions
                </Text>
                <Text style={styles.settingDescription}>
                  Read our terms of service
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </Pressable>

          <Pressable style={[styles.settingItem, isDarkMode && styles.settingItemDark]}>
            <View style={styles.settingInfo}>
              <Ionicons name="shield-checkmark" size={24} color="#06B6D4" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, isDarkMode && styles.textDark]}>
                  Privacy Policy
                </Text>
                <Text style={styles.settingDescription}>
                  How we handle your data
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6C757D" />
          </Pressable>
        </View>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Loveble v1.0.0</Text>
          <Text style={styles.copyrightText}>Made with ❤️</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  backButton: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
  },
  textDark: {
    color: '#FFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  settingItemDark: {
    backgroundColor: '#1E1E1E',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#6C757D',
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  versionText: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 12,
    color: '#6C757D',
  },
});
