import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { pushRoute } from '../../src/navigation/routerHelpers';
import { useStore } from '../../src/store/useStore';
import { categories } from '../../src/data/mockData';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

export default function SubcategoryScreen() {
  const { id } = useLocalSearchParams();
  const { isDarkMode } = useStore();
  const category = categories.find((c) => c.id === id);

  if (!category || !category.hasSubcategories || !category.subcategories) {
    // If no subcategories, redirect to category products
    router.replace(`/category/${id}`);
    return null;
  }

  const SubcategoryCard = ({ subcategory, index }: any) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    return (
      <Animated.View
        entering={FadeInDown.delay(index * 80).springify()}
        style={styles.cardContainer}
      >
        <Pressable
          onPress={() => pushRoute(`/subcategory/${subcategory.id}`)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[styles.card, isDarkMode && styles.cardDark]}
        >
          <Animated.View style={[styles.cardContent, animatedStyle]}>
            <View style={styles.iconContainer}>
              <Ionicons name={subcategory.icon as any} size={40} color="#FF1493" />
            </View>
            <Text style={[styles.cardTitle, isDarkMode && styles.textDark]}>
              {subcategory.name}
            </Text>
            <Text style={styles.productCount}>
              {subcategory.productCount} items
            </Text>
          </Animated.View>
        </Pressable>
      </Animated.View>
    );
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
        <View style={styles.headerTitle}>
          <Ionicons name={category.icon as any} size={24} color="#FF1493" />
          <Text style={[styles.title, isDarkMode && styles.textDark]}>
            {category.name}
          </Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.subtitle}>
        Choose a subcategory to explore
      </Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {category.subcategories.map((subcategory, index) => (
            <SubcategoryCard
              key={subcategory.id}
              subcategory={subcategory}
              index={index}
            />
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
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
  },
  textDark: {
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#6C757D',
    paddingHorizontal: 16,
    marginBottom: 16,
    textAlign: 'center',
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
  cardContainer: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  cardContent: {
    padding: 20,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 4,
  },
  productCount: {
    fontSize: 12,
    color: '#6C757D',
    textAlign: 'center',
  },
});
