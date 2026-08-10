export type CategoryId = 'all' | 'electronics' | 'fashion' | 'home' | 'beauty' | 'gadgets' | 'grocery';

export interface SubCategory {
  id: string;
  name: string; // Bengali name
  categoryId: CategoryId;
}

export interface Category {
  id: CategoryId;
  name: string;
  iconName: string;
  subcategories: SubCategory[];
}

export interface Product {
  id: string;
  name: string;
  originalPrice: number;
  price: number;
  rating: number;
  reviewCount: number;
  categoryId: CategoryId;
  subcategoryId: string;
  brand: string;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  sizeVariants?: string[];
  colorVariants?: string[];
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  description: string;
}

export type LocationArea = 'inside_dhaka' | 'outside_dhaka' | 'express';

export interface DeliveryAddress {
  id: string;
  label: string; // e.g., 'হোম', 'অফিস'
  recipientName: string;
  phone: string;
  address: string;
  locationArea: LocationArea;
  city: string;
  district: string;
}

export type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'card' | 'cod';

export interface PaymentDetails {
  method: PaymentMethod;
  accountNumber?: string;
  transactionId?: string;
  cardNumberMasked?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  deliveryAddress: DeliveryAddress;
  paymentMethod: PaymentMethod;
  paymentDetails?: PaymentDetails;
  status: OrderStatus;
  trackingCode: string;
  estimatedDelivery: string;
  couponCode?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: DeliveryAddress[];
  orders: Order[];
}

export interface FilterState {
  categoryId: CategoryId;
  subcategoryId: string;
  searchQuery: string;
  priceRange: [number, number];
  selectedBrand: string;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price_low' | 'price_high' | 'rating' | 'newest';
}

export interface AdminDashboardData {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  activeProducts: number;
  pendingOrdersCount: number;
  lowStockItems: Product[];
  recentOrders: Order[];
}
