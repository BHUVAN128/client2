import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { products } from '../src/data/mockData';
import { ProductCard } from '../src/components/ProductCard';

type SortOption = 'default' | 'price-low' | 'price-high' | 'rating';

export default function ProductsScreen() {
  const { isDarkMode } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [refreshing, setRefreshing] = useState(false);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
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
        <Text style={[styles.title, isDarkMode && styles.textDark]}>All Products</Text>
        <Pressable onPress={() => router.push('/search')} style={styles.searchButton}>
          <Ionicons name="search" size={24} color="#212529" />
        </Pressable>
      </View>

      {/* Sort Options */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortContainer}
      >
        <Pressable
          onPress={() => setSortBy('default')}
          style={[
            styles.sortButton,
            sortBy === 'default' && styles.sortButtonActive,
            isDarkMode && styles.sortButtonDark,
          ]}
        >
          <Text
            style={[
              styles.sortText,
              sortBy === 'default' && styles.sortTextActive,
              isDarkMode && sortBy !== 'default' && styles.textDark,
            ]}
          >
            Default
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setSortBy('price-low')}
          style={[
            styles.sortButton,
            sortBy === 'price-low' && styles.sortButtonActive,
            isDarkMode && styles.sortButtonDark,
          ]}
        >
          <Text
            style={[
              styles.sortText,
              sortBy === 'price-low' && styles.sortTextActive,
              isDarkMode && sortBy !== 'price-low' && styles.textDark,
            ]}
          >
            Price: Low to High
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setSortBy('price-high')}
          style={[
            styles.sortButton,
            sortBy === 'price-high' && styles.sortButtonActive,
            isDarkMode && styles.sortButtonDark,
          ]}
        >
          <Text
            style={[
              styles.sortText,
              sortBy === 'price-high' && styles.sortTextActive,
              isDarkMode && sortBy !== 'price-high' && styles.textDark,
            ]}
          >
            Price: High to Low
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setSortBy('rating')}
          style={[
            styles.sortButton,
            sortBy === 'rating' && styles.sortButtonActive,
            isDarkMode && styles.sortButtonDark,
          ]}
        >
          <Text
            style={[
              styles.sortText,
              sortBy === 'rating' && styles.sortTextActive,
              isDarkMode && sortBy !== 'rating' && styles.textDark,
            ]}
          >
            Top Rated
          </Text>
        </Pressable>
      </ScrollView>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF1493" />
        }
      >
        <View style={styles.grid}>
          {sortedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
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
    flex: 1,
    textAlign: 'center',
  },
  textDark: {
    color: '#FFF',
  },
  searchButton: {
    width: 40,
    height: 40,
  },
  sortContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  sortButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  sortButtonDark: {
    backgroundColor: '#1E1E1E',
    borderColor: '#333',
  },
  sortButtonActive: {
    backgroundColor: '#FF1493',
    borderColor: '#FF1493',
  },
  sortText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  sortTextActive: {
    color: '#FFF',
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
