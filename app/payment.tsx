import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { Button } from '../src/components/Button';
import { Order } from '../src/types';

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: 'flash' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'card' },
  { id: 'netbanking', name: 'Net Banking', icon: 'business' },
  { id: 'cod', name: 'Cash on Delivery', icon: 'cash' },
];

export default function PaymentScreen() {
  const { cart, getCartTotal, addresses, addOrder, clearCart, isDarkMode } = useStore();
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  const total = getCartTotal();
  const deliveryFee = 5.99;
  const tax = total * 0.1;
  const grandTotal = total + deliveryFee + tax;

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create order
    const newOrder: Order = {
      id: `ORD${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      items: cart,
      total: grandTotal,
      address: addresses.find((a) => a.isDefault) || addresses[0],
      paymentMethod: paymentMethods.find((m) => m.id === selectedMethod)?.name || 'UPI',
    };

    addOrder(newOrder);
    clearCart();
    setLoading(false);
    router.replace('/order-confirmation');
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
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
          Select Payment Method
        </Text>

        {paymentMethods.map((method) => (
          <Pressable
            key={method.id}
            onPress={() => setSelectedMethod(method.id)}
            style={[
              styles.methodCard,
              selectedMethod === method.id && styles.methodCardActive,
              isDarkMode && styles.methodCardDark,
            ]}
          >
            <View style={styles.methodIcon}>
              <Ionicons
                name={method.icon as any}
                size={24}
                color={selectedMethod === method.id ? '#FF1493' : '#6C757D'}
              />
            </View>
            <Text
              style={[
                styles.methodName,
                isDarkMode && styles.textDark,
                selectedMethod === method.id && styles.methodNameActive,
              ]}
            >
              {method.name}
            </Text>
            <View style={styles.radioContainer}>
              <View
                style={[
                  styles.radio,
                  selectedMethod === method.id && styles.radioActive,
                ]}
              >
                {selectedMethod === method.id && <View style={styles.radioDot} />}
              </View>
            </View>
          </Pressable>
        ))}

        <View style={[styles.summaryCard, isDarkMode && styles.cardDark]}>
          <Text style={[styles.summaryTitle, isDarkMode && styles.textDark]}>
            Payment Summary
          </Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={[styles.summaryValue, isDarkMode && styles.textDark]}>
              ${total.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={[styles.summaryValue, isDarkMode && styles.textDark]}>
              ${deliveryFee.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (10%)</Text>
            <Text style={[styles.summaryValue, isDarkMode && styles.textDark]}>
              ${tax.toFixed(2)}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, isDarkMode && styles.textDark]}>
              Total Amount
            </Text>
            <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, isDarkMode && styles.footerDark]}>
        <Button
          title="Place Order"
          onPress={handlePlaceOrder}
          loading={loading}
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
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 16,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  methodCardDark: {
    backgroundColor: '#1E1E1E',
  },
  methodCardActive: {
    borderColor: '#FF1493',
    backgroundColor: '#FFF0F7',
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  methodName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  methodNameActive: {
    color: '#FF1493',
  },
  radioContainer: {
    padding: 4,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DEE2E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    borderColor: '#FF1493',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF1493',
  },
  summaryCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6C757D',
  },
  summaryValue: {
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
    fontSize: 20,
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
  },
  footerDark: {
    backgroundColor: '#1E1E1E',
    borderTopColor: '#333',
  },
});
