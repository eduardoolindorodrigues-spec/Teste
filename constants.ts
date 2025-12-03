import { Product, CategoryType } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🛍️' },
  { id: 'tech', name: 'Tech', icon: '📱' },
  { id: 'fashion', name: 'Clothes', icon: '👗' },
  { id: 'home', name: 'Home', icon: '🏠' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'toys', name: 'Toys', icon: '🧸' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Wireless Bluetooth Earbuds 5.3 Noise Cancelling Waterproof',
    price: 12.99,
    originalPrice: 45.00,
    rating: 4.8,
    sold: 15400,
    image: 'https://picsum.photos/seed/earbuds/300/300',
    category: CategoryType.TECH,
    isChoice: true,
    description: 'High fidelity sound with deep bass. IPX7 waterproof rating ideal for sports.'
  },
  {
    id: '2',
    title: 'Vintage Oversized T-Shirt Cotton Harajuku Streetwear',
    price: 8.50,
    originalPrice: 19.99,
    rating: 4.5,
    sold: 3200,
    image: 'https://picsum.photos/seed/shirt/300/300',
    category: CategoryType.FASHION,
    isFlash: true,
    description: '100% Cotton. Breathable and stylish for casual wear.'
  },
  {
    id: '3',
    title: 'Smart Watch Series 8 Fitness Tracker Heart Rate Monitor',
    price: 24.99,
    originalPrice: 89.99,
    rating: 4.6,
    sold: 8900,
    image: 'https://picsum.photos/seed/watch/300/300',
    category: CategoryType.TECH,
    isChoice: true
  },
  {
    id: '4',
    title: 'Modern LED Desk Lamp Eye Protection Reading Light',
    price: 15.20,
    originalPrice: 35.00,
    rating: 4.9,
    sold: 1200,
    image: 'https://picsum.photos/seed/lamp/300/300',
    category: CategoryType.HOME
  },
  {
    id: '5',
    title: 'Plush Cute Cat Doll Soft Stuffed Pillow Toy',
    price: 5.99,
    originalPrice: 12.00,
    rating: 4.7,
    sold: 450,
    image: 'https://picsum.photos/seed/cattoy/300/300',
    category: CategoryType.TOYS
  },
  {
    id: '6',
    title: 'Professional Makeup Brush Set 12pcs',
    price: 3.99,
    originalPrice: 15.00,
    rating: 4.3,
    sold: 21000,
    image: 'https://picsum.photos/seed/makeup/300/300',
    category: CategoryType.BEAUTY,
    isFlash: true
  },
  {
    id: '7',
    title: 'Men Running Shoes Breathable Sneakers',
    price: 18.99,
    originalPrice: 50.00,
    rating: 4.4,
    sold: 5600,
    image: 'https://picsum.photos/seed/shoes/300/300',
    category: CategoryType.FASHION
  },
  {
    id: '8',
    title: 'RGB Mechanical Gaming Keyboard Blue Switch',
    price: 35.50,
    originalPrice: 90.00,
    rating: 4.8,
    sold: 3400,
    image: 'https://picsum.photos/seed/keyboard/300/300',
    category: CategoryType.TECH,
    isChoice: true
  },
  {
    id: '9',
    title: 'Portable Mini Blender Smoothie Maker',
    price: 11.20,
    originalPrice: 28.00,
    rating: 4.5,
    sold: 7800,
    image: 'https://picsum.photos/seed/blender/300/300',
    category: CategoryType.HOME
  },
  {
    id: '10',
    title: 'Ceramic Coffee Mug Nordic Style',
    price: 4.50,
    originalPrice: 10.00,
    rating: 4.9,
    sold: 230,
    image: 'https://picsum.photos/seed/mug/300/300',
    category: CategoryType.HOME
  },
  {
    id: '11',
    title: 'Drone 4K HD Camera Professional Foldable',
    price: 45.99,
    originalPrice: 120.00,
    rating: 4.1,
    sold: 980,
    image: 'https://picsum.photos/seed/drone/300/300',
    category: CategoryType.TECH
  },
  {
    id: '12',
    title: 'Yoga Mat Non-slip Thick Exercise Mat',
    price: 14.00,
    originalPrice: 30.00,
    rating: 4.6,
    sold: 3000,
    image: 'https://picsum.photos/seed/yoga/300/300',
    category: CategoryType.HOME
  }
];