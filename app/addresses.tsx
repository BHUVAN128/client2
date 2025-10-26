import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { Button } from '../src/components/Button';
import { Address } from '../src/types';

export default function AddressesScreen() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress, isDarkMode } = useStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handleSaveAddress = () => {
    const newAddress: Address = {
      id: Date.now().toString(),
      ...formData,
      isDefault: addresses.length === 0,
    };
    addAddress(newAddress);
    setModalVisible(false);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
    });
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
        <Text style={[styles.title, isDarkMode && styles.textDark]}>My Addresses</Text>
        <Pressable onPress={() => setModalVisible(true)} style={styles.addButton}>
          <Ionicons name="add" size={24} color="#FF1493" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {addresses.map((address) => (
          <View key={address.id} style={[styles.addressCard, isDarkMode && styles.cardDark]}>
            {address.isDefault && (
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultText}>DEFAULT</Text>
              </View>
            )}
            <View style={styles.addressHeader}>
              <View style={styles.addressIcon}>
                <Ionicons name="location" size={24} color="#FF1493" />
              </View>
              <View style={styles.addressInfo}>
                <Text style={[styles.addressName, isDarkMode && styles.textDark]}>
                  {address.name}
                </Text>
                <Text style={styles.addressText}>
                  {address.addressLine1}
                </Text>
                {address.addressLine2 && (
                  <Text style={styles.addressText}>
                    {address.addressLine2}
                  </Text>
                )}
                <Text style={styles.addressText}>
                  {address.city}, {address.state} {address.pincode}
                </Text>
                <Text style={styles.addressText}>{address.phone}</Text>
              </View>
            </View>
            <View style={styles.addressActions}>
              {!address.isDefault && (
                <Pressable
                  onPress={() => setDefaultAddress(address.id)}
                  style={[styles.actionButton, isDarkMode && styles.actionButtonDark]}
                >
                  <Ionicons name="checkmark-circle-outline" size={20} color="#28A745" />
                  <Text style={styles.actionText}>Set Default</Text>
                </Pressable>
              )}
              <Pressable
                onPress={() => deleteAddress(address.id)}
                style={[styles.actionButton, isDarkMode && styles.actionButtonDark]}
              >
                <Ionicons name="trash-outline" size={20} color="#DC3545" />
                <Text style={[styles.actionText, { color: '#DC3545' }]}>Delete</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Add Address Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, isDarkMode && styles.modalContentDark]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, isDarkMode && styles.textDark]}>
                Add New Address
              </Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#6C757D" />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.form}>
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  placeholder="Name (e.g. Home, Office)"
                  placeholderTextColor="#6C757D"
                  value={formData.name}
                  onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  placeholder="Phone Number"
                  placeholderTextColor="#6C757D"
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  keyboardType="phone-pad"
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  placeholder="Address Line 1"
                  placeholderTextColor="#6C757D"
                  value={formData.addressLine1}
                  onChangeText={(text) => setFormData({ ...formData, addressLine1: text })}
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  placeholder="Address Line 2 (Optional)"
                  placeholderTextColor="#6C757D"
                  value={formData.addressLine2}
                  onChangeText={(text) => setFormData({ ...formData, addressLine2: text })}
                />
                <View style={styles.row}>
                  <TextInput
                    style={[styles.input, styles.halfInput, isDarkMode && styles.inputDark]}
                    placeholder="City"
                    placeholderTextColor="#6C757D"
                    value={formData.city}
                    onChangeText={(text) => setFormData({ ...formData, city: text })}
                  />
                  <TextInput
                    style={[styles.input, styles.halfInput, isDarkMode && styles.inputDark]}
                    placeholder="State"
                    placeholderTextColor="#6C757D"
                    value={formData.state}
                    onChangeText={(text) => setFormData({ ...formData, state: text })}
                  />
                </View>
                <TextInput
                  style={[styles.input, isDarkMode && styles.inputDark]}
                  placeholder="Pincode"
                  placeholderTextColor="#6C757D"
                  value={formData.pincode}
                  onChangeText={(text) => setFormData({ ...formData, pincode: text })}
                  keyboardType="number-pad"
                />
              </View>

              <Button
                title="Save Address"
                onPress={handleSaveAddress}
                fullWidth
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    flex: 1,
    textAlign: 'center',
  },
  textDark: {
    color: '#FFF',
  },
  addButton: {
    width: 40,
    height: 40,
  },
  scrollContent: {
    padding: 16,
  },
  addressCard: {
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
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  defaultBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#28A745',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  defaultText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  addressHeader: {
    flexDirection: 'row',
    marginBottom: 12,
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
  addressActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  actionButtonDark: {
    backgroundColor: '#2D2D2D',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#28A745',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalContentDark: {
    backgroundColor: '#1E1E1E',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
  },
  form: {
    gap: 16,
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#212529',
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  inputDark: {
    backgroundColor: '#2D2D2D',
    borderColor: '#333',
    color: '#FFF',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
});
