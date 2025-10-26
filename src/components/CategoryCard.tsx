import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../types';
import { pushRoute } from '../navigation/routerHelpers';
import { useStore } from '../store/useStore';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const { isDarkMode } = useStore();

  const handlePress = () => {
    if (category.hasSubcategories) {
      pushRoute(`/subcategory-list/${category.id}`);
    } else {
      pushRoute(`/category/${category.id}`);
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80).springify()}
      style={styles.container}
    >
      <Pressable
        onPress={handlePress}
        style={[styles.card, isDarkMode && styles.cardDark]}
      >
        <View style={styles.iconContainer}>
          <Ionicons name={category.icon as any} size={32} color="#FF1493" />
        </View>
        <Text style={[styles.name, isDarkMode && styles.textDark]}>
          {category.name}
        </Text>
        <Text style={styles.count}>{category.productCount} items</Text>
        {category.hasSubcategories && (
          <View style={styles.badge}>
            <Ionicons name="chevron-forward" size={12} color="#FF1493" />
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  cardDark: {
    backgroundColor: '#1E1E1E',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  textDark: {
    color: '#FFF',
  },
  count: {
    fontSize: 12,
    color: '#6C757D',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
