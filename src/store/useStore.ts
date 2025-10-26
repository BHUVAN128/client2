import { create } from 'zustand';
import { Product, CartItem, Address, User, Order } from '../types';
import { mockUser, mockAddresses, mockOrders } from '../data/mockData';

interface AppStore {
  // User
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => void;
  logout: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, selectedSize?: string, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  
  // Wishlist
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (productId: string) => void;
  
  // Addresses
  addresses: Address[];
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  
  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;
  
  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useStore = create<AppStore>((set, get) => ({
  // User
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  login: (email, password) => {
    // Mock login - in real app, this would call an API
    set({ user: mockUser, isAuthenticated: true });
  },
  logout: () => set({ 
    user: null, 
    isAuthenticated: false, 
    cart: [], 
    wishlist: [],
  }),
  
  // Cart
  cart: [],
  addToCart: (product, selectedSize, selectedColor) => {
    const cart = get().cart;
    const existingItem = cart.find(
      (item) => 
        item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
    );
    
    if (existingItem) {
      set({
        cart: cart.map((item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ 
        cart: [...cart, { 
          product, 
          quantity: 1,
          selectedSize,
          selectedColor,
        }] 
      });
    }
  },
  removeFromCart: (productId) =>
    set({ cart: get().cart.filter((item) => item.product.id !== productId) }),
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
    } else {
      set({
        cart: get().cart.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        ),
      });
    }
  },
  clearCart: () => set({ cart: [] }),
  getCartTotal: () => {
    return get().cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },
  
  // Wishlist
  wishlist: [],
  addToWishlist: (product) => {
    if (!get().isInWishlist(product.id)) {
      set({ wishlist: [...get().wishlist, product] });
    }
  },
  removeFromWishlist: (productId) =>
    set({ wishlist: get().wishlist.filter((p) => p.id !== productId) }),
  isInWishlist: (productId) =>
    get().wishlist.some((p) => p.id === productId),
  moveToCart: (productId) => {
    const product = get().wishlist.find((p) => p.id === productId);
    if (product) {
      get().addToCart(product);
      get().removeFromWishlist(productId);
    }
  },
  
  // Addresses
  addresses: mockAddresses,
  addAddress: (address) =>
    set({ addresses: [...get().addresses, address] }),
  updateAddress: (address) =>
    set({
      addresses: get().addresses.map((a) =>
        a.id === address.id ? address : a
      ),
    }),
  deleteAddress: (addressId) =>
    set({ addresses: get().addresses.filter((a) => a.id !== addressId) }),
  setDefaultAddress: (addressId) =>
    set({
      addresses: get().addresses.map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      })),
    }),
  
  // Orders
  orders: mockOrders,
  addOrder: (order) => set({ orders: [order, ...get().orders] }),
  
  // Theme
  isDarkMode: false,
  toggleTheme: () => set({ isDarkMode: !get().isDarkMode }),
  
  // Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
