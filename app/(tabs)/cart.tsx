import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../src/store/useStore';
import { Button } from '../../src/components/Button';
import { EmptyState } from '../../src/components/EmptyState';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function CartScreen() {
  const { cart, updateQuantity, removeFromCart, getCartTotal, isDarkMode } = useStore();
  const total = getCartTotal();

  if (cart.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, isDarkMode && styles.containerDark]}
        edges={['top']}
      >
        <View style={styles.header}>
          <Text style={[styles.title, isDarkMode && styles.textDark]}>Shopping Cart</Text>
        </View>
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Add some products to get started"
        />
        <View style={styles.emptyActions}>
          <Button
            title="Start Shopping"
            onPress={() => router.push('/products')}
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
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Shopping Cart</Text>
        <Text style={styles.itemCount}>{cart.length} items</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {cart.map((item, index) => (
          <Animated.View
            key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
            entering={FadeInDown.delay(index * 100).springify()}
            style={[styles.cartItem, isDarkMode && styles.cartItemDark]}
          >
            <Image source={{ uri: item.product.image }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <Text
                style={[styles.itemName, isDarkMode && styles.textDark]}
                numberOfLines={2}
              >
                {item.product.name}
              </Text>
              {item.selectedSize && (
                <Text style={styles.itemAttribute}>Size: {item.selectedSize}</Text>
              )}
              {item.selectedColor && (
                <Text style={styles.itemAttribute}>Color: {item.selectedColor}</Text>
              )}
              <Text style={styles.itemPrice}>${item.product.price.toFixed(2)}</Text>

              <View style={styles.quantityContainer}>
                <Pressable
                  onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                  style={[styles.quantityButton, isDarkMode && styles.quantityButtonDark]}
                >
                  <Ionicons name="remove" size={16} color="#FF1493" />
                </Pressable>
                <Text style={[styles.quantity, isDarkMode && styles.textDark]}>
                  {item.quantity}
                </Text>
                <Pressable
                  onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                  style={[styles.quantityButton, isDarkMode && styles.quantityButtonDark]}
                >
                  <Ionicons name="add" size={16} color="#FF1493" />
                </Pressable>
              </View>
            </View>

            <Pressable
              onPress={() => removeFromCart(item.product.id)}
              style={styles.deleteButton}
            >
              <Ionicons name="trash-outline" size={20} color="#DC3545" />
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>

      <View style={[styles.footer, isDarkMode && styles.footerDark]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, isDarkMode && styles.textDark]}>Total:</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>
        <Button
          title="Proceed to Checkout"
          onPress={() => router.push('/checkout')}
          fullWidth
        />
      </View>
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
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212529',
  },
  itemCount: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 4,
  },
  textDark: {
    color: '#FFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cartItemDark: {
    backgroundColor: '#1E1E1E',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  itemAttribute: {
    fontSize: 12,
    color: '#6C757D',
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF1493',
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonDark: {
    backgroundColor: '#2D1B2E',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '700',
    color: '#212529',
    minWidth: 24,
    textAlign: 'center',
  },
  deleteButton: {
    padding: 8,
  },
  emptyActions: {
    padding: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#DEE2E6',
    gap: 16,
  },
  footerDark: {
    backgroundColor: '#1E1E1E',
    borderTopColor: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF1493',
  },
});
