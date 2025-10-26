import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { products } from '../src/data/mockData';
import { ProductCard } from '../src/components/ProductCard';
import { EmptyState } from '../src/components/EmptyState';

export default function SearchScreen() {
  const { isDarkMode, searchQuery, setSearchQuery } = useStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(localQuery.toLowerCase()) ||
    product.brand?.toLowerCase().includes(localQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(localQuery.toLowerCase())
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [localQuery]);

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#212529" />
        </Pressable>
        <View style={[styles.searchContainer, isDarkMode && styles.searchContainerDark]}>
          <Ionicons name="search" size={20} color="#6C757D" />
          <TextInput
            style={[styles.searchInput, isDarkMode && styles.textDark]}
            placeholder="Search products..."
            placeholderTextColor="#6C757D"
            value={localQuery}
            onChangeText={setLocalQuery}
            autoFocus
          />
          {localQuery.length > 0 && (
            <Pressable onPress={() => setLocalQuery('')}>
              <Ionicons name="close-circle" size={20} color="#6C757D" />
            </Pressable>
          )}
        </View>
      </View>

      {localQuery.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="search-outline"
            title="Search Products"
            message="Start typing to search for products"
          />
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="search-outline"
            title="No Results"
            message={`No products found for "${localQuery}"`}
          />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.resultCount}>
            {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} found
          </Text>
          <View style={styles.grid}>
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </View>
        </ScrollView>
      )}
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
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  searchContainerDark: {
    backgroundColor: '#1E1E1E',
    borderColor: '#333',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
  },
  textDark: {
    color: '#FFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  resultCount: {
    fontSize: 14,
    color: '#6C757D',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
