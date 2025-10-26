import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../src/store/useStore';

const menuItems = [
  {
    id: '1',
    title: 'My Orders',
    icon: 'receipt-outline',
    route: '/orders',
    color: '#FF1493',
  },
  {
    id: '2',
    title: 'Addresses',
    icon: 'location-outline',
    route: '/addresses',
    color: '#9D4EDD',
  },
  {
    id: '3',
    title: 'Settings',
    icon: 'settings-outline',
    route: '/settings',
    color: '#10B981',
  },
  {
    id: '4',
    title: 'Help & Support',
    icon: 'help-circle-outline',
    route: '/settings',
    color: '#F59E0B',
  },
];

export default function ProfileScreen() {
  const { user, logout, isDarkMode, cart, wishlist, orders } = useStore();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={[styles.profileHeader, isDarkMode && styles.profileHeaderDark]}>
          <View style={styles.avatarContainer}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={48} color="#FFF" />
              </View>
            )}
          </View>
          <Text style={[styles.userName, isDarkMode && styles.textDark]}>
            {user?.name}
          </Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <Text style={styles.userPhone}>{user?.phone}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, isDarkMode && styles.statCardDark]}>
            <Ionicons name="cart" size={24} color="#FF1493" />
            <Text style={[styles.statValue, isDarkMode && styles.textDark]}>
              {cart.length}
            </Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </View>
          <View style={[styles.statCard, isDarkMode && styles.statCardDark]}>
            <Ionicons name="heart" size={24} color="#FF1493" />
            <Text style={[styles.statValue, isDarkMode && styles.textDark]}>
              {wishlist.length}
            </Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={[styles.statCard, isDarkMode && styles.statCardDark]}>
            <Ionicons name="receipt" size={24} color="#FF1493" />
            <Text style={[styles.statValue, isDarkMode && styles.textDark]}>
              {orders.length}
            </Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(item.route as any)}
              style={[styles.menuItem, isDarkMode && styles.menuItemDark]}
            >
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon as any} size={24} color={item.color} />
              </View>
              <Text style={[styles.menuTitle, isDarkMode && styles.textDark]}>
                {item.title}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#6C757D" />
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <Pressable
          onPress={handleLogout}
          style={[styles.logoutButton, isDarkMode && styles.logoutButtonDark]}
        >
          <Ionicons name="log-out-outline" size={24} color="#DC3545" />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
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
  scrollContent: {
    paddingBottom: 24,
  },
  profileHeader: {
    backgroundColor: '#FFF',
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  profileHeaderDark: {
    backgroundColor: '#1E1E1E',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF1493',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  textDark: {
    color: '#FFF',
  },
  userEmail: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
    color: '#6C757D',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  statCardDark: {
    backgroundColor: '#1E1E1E',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 4,
  },
  menuContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  menuItemDark: {
    backgroundColor: '#1E1E1E',
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    marginTop: 24,
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  logoutButtonDark: {
    backgroundColor: '#1E1E1E',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#DC3545',
  },
});
