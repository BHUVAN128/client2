import { Subcategory } from '../types';

export const electronicsSubcategories: Subcategory[] = [
  { id: 'sub1', name: 'Mobiles', icon: 'phone-portrait-outline', categoryId: '1', productCount: 45 },
  { id: 'sub2', name: 'Laptops', icon: 'laptop-outline', categoryId: '1', productCount: 32 },
  { id: 'sub3', name: 'Tablets', icon: 'tablet-portrait-outline', categoryId: '1', productCount: 28 },
  { id: 'sub4', name: 'Televisions', icon: 'tv-outline', categoryId: '1', productCount: 24 },
  { id: 'sub5', name: 'Headphones', icon: 'headset-outline', categoryId: '1', productCount: 56 },
  { id: 'sub6', name: 'Smartwatches', icon: 'watch-outline', categoryId: '1', productCount: 38 },
  { id: 'sub7', name: 'Cameras', icon: 'camera-outline', categoryId: '1', productCount: 22 },
  { id: 'sub8', name: 'Gaming Consoles', icon: 'game-controller-outline', categoryId: '1', productCount: 18 },
  { id: 'sub9', name: 'Accessories', icon: 'construct-outline', categoryId: '1', productCount: 67 },
  { id: 'sub10', name: 'Home Appliances', icon: 'home-outline', categoryId: '1', productCount: 41 },
];

export const fashionSubcategories: Subcategory[] = [
  { id: 'sub11', name: "Men's Clothing", icon: 'man-outline', categoryId: '2', productCount: 120 },
  { id: 'sub12', name: "Women's Clothing", icon: 'woman-outline', categoryId: '2', productCount: 180 },
  { id: 'sub13', name: "Kid's Wear", icon: 'people-outline', categoryId: '2', productCount: 85 },
  { id: 'sub14', name: 'Footwear', icon: 'footsteps-outline', categoryId: '2', productCount: 95 },
  { id: 'sub15', name: 'Bags & Luggage', icon: 'bag-handle-outline', categoryId: '2', productCount: 62 },
  { id: 'sub16', name: 'Jewelry', icon: 'diamond-outline', categoryId: '2', productCount: 48 },
  { id: 'sub17', name: 'Watches', icon: 'time-outline', categoryId: '2', productCount: 55 },
  { id: 'sub18', name: 'Eyewear', icon: 'glasses-outline', categoryId: '2', productCount: 42 },
];

export const toysSubcategories: Subcategory[] = [
  { id: 'sub19', name: 'Action Figures', icon: 'person-outline', categoryId: '7', productCount: 45 },
  { id: 'sub20', name: 'Board Games', icon: 'grid-outline', categoryId: '7', productCount: 38 },
  { id: 'sub21', name: 'Puzzles', icon: 'extension-puzzle-outline', categoryId: '7', productCount: 52 },
  { id: 'sub22', name: 'Educational Toys', icon: 'school-outline', categoryId: '7', productCount: 64 },
  { id: 'sub23', name: 'Remote Control', icon: 'radio-outline', categoryId: '7', productCount: 35 },
  { id: 'sub24', name: 'Soft Toys', icon: 'happy-outline', categoryId: '7', productCount: 58 },
];

export const grocerySubcategories: Subcategory[] = [
  { id: 'sub25', name: 'Fresh Produce', icon: 'leaf-outline', categoryId: '8', productCount: 120 },
  { id: 'sub26', name: 'Dairy Products', icon: 'water-outline', categoryId: '8', productCount: 85 },
  { id: 'sub27', name: 'Beverages', icon: 'beer-outline', categoryId: '8', productCount: 95 },
  { id: 'sub28', name: 'Snacks', icon: 'fast-food-outline', categoryId: '8', productCount: 110 },
  { id: 'sub29', name: 'Bakery', icon: 'pizza-outline', categoryId: '8', productCount: 68 },
  { id: 'sub30', name: 'Personal Care', icon: 'body-outline', categoryId: '8', productCount: 78 },
];

export const allSubcategories = [
  ...electronicsSubcategories,
  ...fashionSubcategories,
  ...toysSubcategories,
  ...grocerySubcategories,
];
