import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { Button } from '../src/components/Button';

export default function CheckoutScreen() {
  const { cart, getCartTotal, addresses, isDarkMode } = useStore();
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id
  );

  const total = getCartTotal();
  const deliveryFee = 5.99;
  const tax = total * 0.1;
  const grandTotal = total + deliveryFee + tax;

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);

  const handleProceed = () => {
    router.push('/payment');
  };

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#212529" />
        </Pressable>
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Delivery Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Delivery Address
            </Text>
            <Pressable onPress={() => router.push('/addresses')}>
              <Text style={styles.changeText}>Change</Text>
            </Pressable>
          </View>
          {selectedAddress && (
            <View style={[styles.addressCard, isDarkMode && styles.cardDark]}>
              <View style={styles.addressIcon}>
                <Ionicons name="location" size={24} color="#FF1493" />
              </View>
              <View style={styles.addressInfo}>
                <Text style={[styles.addressName, isDarkMode && styles.textDark]}>
                  {selectedAddress.name}
                </Text>
                <Text style={styles.addressText}>
                  {selectedAddress.addressLine1}
                </Text>
                {selectedAddress.addressLine2 && (
                  <Text style={styles.addressText}>
                    {selectedAddress.addressLine2}
                  </Text>
                )}
                <Text style={styles.addressText}>
                  {selectedAddress.city}, {selectedAddress.state} {selectedAddress.pincode}
                </Text>
                <Text style={styles.addressText}>{selectedAddress.phone}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Order Items ({cart.length})
          </Text>
          {cart.map((item) => (
            <View
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              style={[styles.cartItem, isDarkMode && styles.cardDark]}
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
                <Text style={styles.itemPrice}>
                  ${item.product.price.toFixed(2)} x {item.quantity}
                </Text>
              </View>
              <Text style={styles.itemTotal}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        {/* Price Details */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
            Price Details
          </Text>
          <View style={[styles.priceCard, isDarkMode && styles.cardDark]}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Subtotal</Text>
              <Text style={[styles.priceValue, isDarkMode && styles.textDark]}>
                ${total.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery Fee</Text>
              <Text style={[styles.priceValue, isDarkMode && styles.textDark]}>
                ${deliveryFee.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Tax (10%)</Text>
              <Text style={[styles.priceValue, isDarkMode && styles.textDark]}>
                ${tax.toFixed(2)}
              </Text>
            </View>
            <View style={[styles.priceRow, styles.totalRow]}>
              <Text style={[styles.totalLabel, isDarkMode && styles.textDark]}>
                Grand Total
              </Text>
              <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, isDarkMode && styles.footerDark]}>
        <View style={styles.footerTotal}>
          <Text style={styles.footerLabel}>Total</Text>
          <Text style={styles.footerAmount}>${grandTotal.toFixed(2)}</Text>
        </View>
        <Button title="Proceed to Payment" onPress={handleProceed} fullWidth />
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
    paddingBottom: 120,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
  },
  changeText: {
    fontSize: 14,
    color: '#FF1493',
    fontWeight: '600',
  },
  addressCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  addressIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  addressInfo: {
    flex: 1,
  },
  addressName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 2,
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
  itemImage: {
    width: 60,
    height: 60,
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
    fontSize: 12,
    color: '#6C757D',
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF1493',
  },
  priceCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: '#6C757D',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#DEE2E6',
    paddingTop: 12,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF1493',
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
    gap: 12,
  },
  footerDark: {
    backgroundColor: '#1E1E1E',
    borderTopColor: '#333',
  },
  footerTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C757D',
  },
  footerAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF1493',
  },
});
