import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../src/store/useStore';
import { Button } from '../src/components/Button';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';

export default function OrderConfirmationScreen() {
  const { isDarkMode } = useStore();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  useEffect(() => {
    scale.value = withSequence(
      withSpring(1.2, { damping: 10 }),
      withSpring(1)
    );
    opacity.value = withSpring(1);
  }, []);

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.containerDark]}
      edges={['top']}
    >
      <View style={styles.content}>
        <Animated.View style={[styles.iconContainer, animatedStyle]}>
          <Ionicons name="checkmark-circle" size={120} color="#28A745" />
        </Animated.View>

        <Text style={[styles.title, isDarkMode && styles.textDark]}>
          Order Placed Successfully!
        </Text>
        <Text style={styles.message}>
          Thank you for your purchase. Your order has been confirmed and will be delivered soon.
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="View Order"
            onPress={() => router.replace('/orders')}
            variant="outline"
            fullWidth
          />
          <Button
            title="Back to Home"
            onPress={() => router.replace('/(tabs)')}
            fullWidth
          />
        </View>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 16,
  },
  textDark: {
    color: '#FFF',
  },
  message: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
});
