import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useStore } from '../../src/store/useStore';
import { ProductCard } from '../../src/components/ProductCard';
import { EmptyState } from '../../src/components/EmptyState';
import { Button } from '../../src/components/Button';

export default function WishlistScreen() {
  const { wishlist, isDarkMode } = useStore();

  if (wishlist.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, isDarkMode && styles.containerDark]}
        edges={['top']}
      >
        <View style={styles.header}>
          <Text style={[styles.title, isDarkMode && styles.textDark]}>Wishlist</Text>
        </View>
        <EmptyState
          icon="heart-outline"
          title="Your wishlist is empty"
          message="Save your favorite products here"
        />
        <View style={styles.emptyActions}>
          <Button
            title="Browse Products"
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
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Wishlist</Text>
        <Text style={styles.itemCount}>{wishlist.length} items</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {wishlist.map((product, index) => (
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
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyActions: {
    padding: 24,
  },
});
