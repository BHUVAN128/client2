import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  TextInput,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../src/store/useStore';
import { products, categories } from '../../src/data/mockData';
import { ProductCard } from '../../src/components/ProductCard';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const banners = [
  { id: 1, title: 'Flash Sale', subtitle: 'Up to 50% OFF', gradient: ['#FF1493', '#9D4EDD'] },
  { id: 2, title: 'New Arrivals', subtitle: 'Fresh Collection', gradient: ['#10B981', '#06B6D4'] },
  { id: 3, title: 'Special Offer', subtitle: 'Buy 2 Get 1 Free', gradient: ['#F59E0B', '#EF4444'] },
];

export default function HomeScreen() {
  const { isDarkMode, user } = useStore();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const featuredProducts = products.slice(0, 6);
  const trendingProducts = products.slice(2, 6);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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
        <View>
          <Text style={[styles.greeting, isDarkMode && styles.textDark]}>
            Hello, {user?.name?.split(' ')[0] || 'Guest'}!
          </Text>
          <Text style={styles.subtitle}>Let's go shopping</Text>
        </View>
        <Pressable
          onPress={() => router.push('/search')}
          style={[styles.searchButton, isDarkMode && styles.searchButtonDark]}
        >
          <Ionicons name="search" size={24} color="#FF1493" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF1493" />
        }
      >
        {/* Banner Carousel */}
        <View style={styles.bannerContainer}>
          <Animated.View
            key={currentBanner}
            entering={FadeIn.duration(500)}
            style={[
              styles.banner,
              { backgroundColor: banners[currentBanner].gradient[0] },
            ]}
          >
            <Ionicons name="flash" size={40} color="#FFF" />
            <Text style={styles.bannerTitle}>{banners[currentBanner].title}</Text>
            <Text style={styles.bannerSubtitle}>{banners[currentBanner].subtitle}</Text>
            <Pressable
              style={styles.shopNowButton}
              onPress={() => router.push('/products')}
            >
              <Text style={styles.shopNowText}>Shop Now</Text>
              <Ionicons name="arrow-forward" size={16} color="#FF1493" />
            </Pressable>
          </Animated.View>
          <View style={styles.indicators}>
            {banners.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentBanner && styles.indicatorActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Categories
            </Text>
            <Pressable onPress={() => router.push('/(tabs)/categories')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.slice(0, 6).map((category) => (
              <Pressable
                key={category.id}
                onPress={() => router.push(`/category/${category.id}`)}
                style={[styles.categoryCard, isDarkMode && styles.categoryCardDark]}
              >
                <View style={styles.categoryIcon}>
                  <Ionicons name={category.icon as any} size={24} color="#FF1493" />
                </View>
                <Text
                  style={[styles.categoryName, isDarkMode && styles.textDark]}
                  numberOfLines={1}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Featured Products
            </Text>
            <Pressable onPress={() => router.push('/products')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <View style={styles.productsGrid}>
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </View>
        </View>

        {/* Trending Now */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.trendingHeader}>
              <Ionicons name="trending-up" size={24} color="#FF1493" />
              <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
                Trending Now
              </Text>
            </View>
          </View>
          <View style={styles.productsGrid}>
            {trendingProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </View>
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
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 2,
  },
  textDark: {
    color: '#FFF',
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchButtonDark: {
    backgroundColor: '#1E1E1E',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  bannerContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  banner: {
    height: 180,
    borderRadius: 20,
    padding: 24,
    justifyContent: 'center',
    marginBottom: 12,
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 8,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: '#FFF',
    marginTop: 4,
    opacity: 0.9,
  },
  shopNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    marginTop: 16,
    alignSelf: 'flex-start',
    gap: 8,
  },
  shopNowText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF1493',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DEE2E6',
  },
  indicatorActive: {
    backgroundColor: '#FF1493',
    width: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
  },
  seeAll: {
    fontSize: 14,
    color: '#FF1493',
    fontWeight: '600',
  },
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryCard: {
    width: 80,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFF',
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  categoryCardDark: {
    backgroundColor: '#1E1E1E',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#212529',
    textAlign: 'center',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
});
