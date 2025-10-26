export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  description: string;
  category: string;
  subcategory?: string;
  stock: number;
  discount?: number;
  brand?: string;
  sizes?: string[];
  colors?: string[];
}

export interface Subcategory {
  id: string;
  name: string;
  icon: string;
  categoryId: string;
  productCount: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
  hasSubcategories?: boolean;
  subcategories?: Subcategory[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'delivered' | 'pending' | 'cancelled' | 'shipped';
  items: CartItem[];
  total: number;
  address: Address;
  paymentMethod: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}
