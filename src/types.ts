export type BrandName = 'Nike' | 'Adidas' | 'Puma' | 'Under Armour';

export type CategoryName = 'Hoodies' | 'T-Shirts' | 'Jackets' | 'Pants' | 'Accessories';

export type ApparelSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: BrandName;
  category: CategoryName;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  hoverImage?: string;
  badge?: 'NEW DROP' | 'BESTSELLER' | 'LIMITED' | 'SALE 30%' | 'HOT';
  description: string;
  features: string[];
  sizes: ApparelSize[];
  colors: ColorOption[];
  inStock: boolean;
  stockCount: number;
  material: string;
  sku: string;
}

export interface CartItem {
  product: Product;
  selectedSize: ApparelSize;
  selectedColor: ColorOption;
  quantity: number;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedBrand: string;
  selectedSize: string;
  selectedColor: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating';
  onlyInStock: boolean;
  onlyOnSale: boolean;
}

export interface UserOrder {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
}
