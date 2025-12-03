export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  rating: number;
  sold: number;
  image: string;
  category: string;
  isChoice?: boolean;
  isFlash?: boolean;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum CategoryType {
  ALL = 'All',
  TECH = 'Tech',
  FASHION = 'Fashion',
  HOME = 'Home',
  BEAUTY = 'Beauty',
  TOYS = 'Toys'
}

export interface SearchResult {
  productIds: string[];
  reasoning: string;
}