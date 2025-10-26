import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { EmptyState } from '../src/components/EmptyState';
import { Button } from '../src/components/Button';
import Animated, { FadeInDown } from 'react-native-reanimated';

const statusColors = {
  delivered: '#28A745',
  shipped: '#17A2B8',
  pending: '#FFC107',
  cancelled: '#DC3545',
};

const statusIcons = {
  delivered: 'checkmark-circle',
  shipped: 'airplane',
  pending: 'time',
  cancelled: 'close-circle',
};

export default function OrdersScreen() {
  const { orders, isDarkMode } = useStore();

  if (orders.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, isDarkMode && styles.containerDark]}
        edges={['top']}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#212529" />
          </Pressable>
          <Text style={[styles.title, isDarkMode && styles.textDark]}>My Orders</Text>
          <View style={{ width: 40 }} />
        </View>
        <EmptyState
          icon="receipt-outline"
          title="No Orders Yet"
          message="Start shopping to see your orders here"
        />
        <View style={styles.emptyActions}>
          <Button
            title="Start Shopping"
            onPress={() => router.replace('/(tabs)')}
            fullWidth
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#212529" />
        </Pressable>
        <Text style={[styles.title, isDarkMode && styles.textDark]}>My Orders</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {orders.map((order, index) => (
          <Animated.View
            key={order.id}
            entering={FadeInDown.delay(index * 100).springify()}
            style={[styles.orderCard, isDarkMode && styles.orderCardDark]}
          >
            <View style={styles.orderHeader}>
              <View>
                <Text style={[styles.orderId, isDarkMode && styles.textDark]}>
                  Order #{order.id}
                </Text>
                <Text style={styles.orderDate}>{order.date}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: `${statusColors[order.status]}20` },
                ]}
              >
                <Ionicons
                  name={statusIcons[order.status] as any}
                  size={16}
                  color={statusColors[order.status]}
                />
                <Text
                  style={[
                    styles.statusText,
                    { color: statusColors[order.status] },
                  ]}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Text>
              </View>
            </View>

            <View style={styles.itemsPreview}>
              {order.items.slice(0, 3).map((item, idx) => (
                <Text
                  key={idx}
                  style={styles.itemName}
                  numberOfLines={1}
                >
                  • {item.product.name} x{item.quantity}
                </Text>
              ))}
              {order.items.length > 3 && (
                <Text style={styles.moreItems}>
                  +{order.items.length - 3} more item(s)
                </Text>
              )}
            </View>

            <View style={styles.orderFooter}>
              <View>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalAmount}>${order.total.toFixed(2)}</Text>
              </View>
              <Pressable style={styles.detailsButton}>
                <Text style={styles.detailsText}>View Details</Text>
                <Ionicons name="chevron-forward" size={20} color="#FF1493" />
              </Pressable>
            </View>
          </Animated.View>
        ))}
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
  },
  orderCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  orderCardDark: {
    backgroundColor: '#1E1E1E',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
  },
  orderDate: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  itemsPreview: {
    marginBottom: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#DEE2E6',
  },
  itemName: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 4,
  },
  moreItems: {
    fontSize: 12,
    color: '#FF1493',
    fontWeight: '600',
    marginTop: 4,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: '#6C757D',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF1493',
    marginTop: 2,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF1493',
  },
  emptyActions: {
    padding: 24,
  },
});
