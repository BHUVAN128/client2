import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../src/store/useStore';
import { products } from '../../src/data/mockData';
import Animated, {
  FadeInDown,
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const product = products.find((p) => p.id === id);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isDarkMode } =
    useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [showFloatingCart, setShowFloatingCart] = useState(false);

  // Animation values
  const cartButtonScale = useSharedValue(1);
  const buyButtonScale = useSharedValue(1);
  const floatingCartOpacity = useSharedValue(0);
  const floatingCartTranslateY = useSharedValue(0);

  if (!product) {
    return (
      <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
        <Text style={[styles.errorText, isDarkMode && styles.textDark]}>
          Product not found
        </Text>
      </SafeAreaView>
    );
  }

  const images = product.images || [product.image];
  const inWishlist = isInWishlist(product.id);

  const animatedCartButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cartButtonScale.value }],
  }));

  const animatedBuyButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buyButtonScale.value }],
  }));

  const floatingCartStyle = useAnimatedStyle(() => ({
    opacity: floatingCartOpacity.value,
    transform: [{ translateY: floatingCartTranslateY.value }],
  }));

  const handleAddToCart = useCallback(() => {
    // Glowing animation
    cartButtonScale.value = withSequence(
      withSpring(1.1),
      withSpring(0.95),
      withSpring(1)
    );

    // Floating cart animation
    floatingCartOpacity.value = withTiming(1, { duration: 200 });
    floatingCartTranslateY.value = withSequence(
      withTiming(-100, { duration: 800 }),
      withTiming(-120, { duration: 200 }, () => {
        floatingCartOpacity.value = withTiming(0, { duration: 200 });
        floatingCartTranslateY.value = 0;
      })
    );

    // Add to cart
    addToCart(product, selectedSize, selectedColor);

    // Show success message
    setTimeout(() => {
      Alert.alert('Success', 'Product added to cart!');
    }, 300);
  }, [product, selectedSize, selectedColor]);

  const handleBuyNow = useCallback(() => {
    buyButtonScale.value = withSequence(
      withSpring(1.05),
      withSpring(1)
    );
    
    addToCart(product, selectedSize, selectedColor);
    setTimeout(() => {
      router.push('/checkout');
    }, 300);
  }, [product, selectedSize, selectedColor]);

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#212529" />
          </Pressable>
          <Pressable onPress={handleWishlist} style={styles.iconButton}>
            <Ionicons
              name={inWishlist ? 'heart' : 'heart-outline'}
              size={24}
              color={inWishlist ? '#FF1493' : '#212529'}
            />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Image Gallery with Hero Animation */}
          <Animated.View entering={FadeIn.duration(400)} style={styles.imageSection}>
            <Image
              source={{ uri: images[selectedImageIndex] }}
              style={styles.mainImage}
              resizeMode="contain"
            />
            {product.discount && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{product.discount}% OFF</Text>
              </View>
            )}
          </Animated.View>

          {/* Image Carousel */}
          {images.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbnailContainer}
            >
              {images.map((img, index) => (
                <Pressable
                  key={index}
                  onPress={() => setSelectedImageIndex(index)}
                  style={[
                    styles.thumbnail,
                    index === selectedImageIndex && styles.thumbnailActive,
                  ]}
                >
                  <Image source={{ uri: img }} style={styles.thumbnailImage} />
                </Pressable>
              ))}
            </ScrollView>
          )}

          {/* Product Info */}
          <Animated.View
            entering={FadeInDown.delay(200).springify()}
            style={styles.infoSection}
          >
            <Text style={[styles.productName, isDarkMode && styles.textDark]}>
              {product.name}
            </Text>
            {product.brand && (
              <Text style={styles.brand}>{product.brand}</Text>
            )}

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={18} color="#FFC107" />
              <Text style={[styles.rating, isDarkMode && styles.textDark]}>
                {product.rating}
              </Text>
              <Text style={styles.reviews}>({product.reviews} reviews)</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.price}>${product.price.toFixed(2)}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>
                  ${product.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>

            <Text style={[styles.stockInfo, product.stock < 10 && styles.lowStock]}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </Text>

            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Description
            </Text>
            <Text style={styles.description}>{product.description}</Text>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
                  Select Size
                </Text>
                <View style={styles.optionsContainer}>
                  {product.sizes.map((size) => (
                    <Pressable
                      key={size}
                      onPress={() => setSelectedSize(size)}
                      style={[
                        styles.optionButton,
                        selectedSize === size && styles.optionButtonActive,
                        isDarkMode && styles.optionButtonDark,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selectedSize === size && styles.optionTextActive,
                          isDarkMode && !selectedSize && styles.textDark,
                        ]}
                      >
                        {size}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </>
            )}

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
                  Select Color
                </Text>
                <View style={styles.optionsContainer}>
                  {product.colors.map((color) => (
                    <Pressable
                      key={color}
                      onPress={() => setSelectedColor(color)}
                      style={[
                        styles.optionButton,
                        selectedColor === color && styles.optionButtonActive,
                        isDarkMode && styles.optionButtonDark,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selectedColor === color && styles.optionTextActive,
                          isDarkMode && !selectedColor && styles.textDark,
                        ]}
                      >
                        {color}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </>
            )}

            {/* Quantity Selector with Animation */}
            <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>
              Quantity
            </Text>
            <View style={styles.quantityContainer}>
              <Pressable
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                style={[styles.quantityButton, isDarkMode && styles.quantityButtonDark]}
              >
                <Ionicons name="remove" size={20} color="#FF1493" />
              </Pressable>
              <Animated.Text
                entering={FadeIn}
                key={quantity}
                style={[styles.quantity, isDarkMode && styles.textDark]}
              >
                {quantity}
              </Animated.Text>
              <Pressable
                onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
                style={[styles.quantityButton, isDarkMode && styles.quantityButtonDark]}
              >
                <Ionicons name="add" size={20} color="#FF1493" />
              </Pressable>
            </View>

            {/* Extra space for footer buttons */}
            <View style={{ height: 100 }} />
          </Animated.View>
        </ScrollView>

        {/* Floating Cart Icon Animation */}
        <Animated.View style={[styles.floatingCart, floatingCartStyle]} pointerEvents="none">
          <Ionicons name="cart" size={32} color="#FF1493" />
        </Animated.View>

        {/* Footer Buttons - Fixed at Bottom */}
        <View style={[styles.footer, isDarkMode && styles.footerDark]}>
          <AnimatedPressable
            onPress={handleAddToCart}
            style={[styles.footerButton, styles.addToCartButton, animatedCartButtonStyle]}
          >
            <Ionicons name="cart-outline" size={20} color="#FF1493" />
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </AnimatedPressable>

          <AnimatedPressable
            onPress={handleBuyNow}
            style={[styles.footerButton, styles.buyNowButton, animatedBuyButtonStyle]}
          >
            <Ionicons name="flash" size={20} color="#FFF" />
            <Text style={styles.buyNowText}>Buy Now</Text>
          </AnimatedPressable>
        </View>
      </SafeAreaView>
    </View>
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
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  imageSection: {
    width: width,
    height: width,
    backgroundColor: '#FFF',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FF1493',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  thumbnailContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  thumbnailActive: {
    borderColor: '#FF1493',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  infoSection: {
    padding: 16,
  },
  productName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  brand: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 12,
  },
  textDark: {
    color: '#FFF',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rating: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 14,
    color: '#6C757D',
    marginLeft: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF1493',
  },
  originalPrice: {
    fontSize: 18,
    color: '#6C757D',
    textDecorationLine: 'line-through',
    marginLeft: 12,
  },
  stockInfo: {
    fontSize: 14,
    color: '#28A745',
    marginBottom: 24,
  },
  lowStock: {
    color: '#DC3545',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 12,
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 22,
    marginBottom: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  optionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DEE2E6',
    backgroundColor: '#FFF',
  },
  optionButtonDark: {
    backgroundColor: '#1E1E1E',
    borderColor: '#333',
  },
  optionButtonActive: {
    borderColor: '#FF1493',
    backgroundColor: '#FFF0F7',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529',
  },
  optionTextActive: {
    color: '#FF1493',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginBottom: 24,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quantityButtonDark: {
    backgroundColor: '#2D1B2E',
  },
  quantity: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
    minWidth: 40,
    textAlign: 'center',
  },
  floatingCart: {
    position: 'absolute',
    top: height * 0.3,
    left: width / 2 - 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#FF1493',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#DEE2E6',
    gap: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  footerDark: {
    backgroundColor: '#1E1E1E',
    borderTopColor: '#333',
  },
  footerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    minHeight: 56,
  },
  addToCartButton: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#FF1493',
  },
  buyNowButton: {
    backgroundColor: '#FF1493',
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF1493',
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  errorText: {
    fontSize: 16,
    color: '#212529',
    textAlign: 'center',
    marginTop: 32,
  },
});