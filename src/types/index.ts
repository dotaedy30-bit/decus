export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  shortDescription: string;
  benefits: string[];
  howToUse: string;
  care: string;
  stock: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type DeliveryMethod = 'retirada' | 'delivery';

export interface Address {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  complement: string;
  reference: string;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: Address;
}

export interface Order {
  id: string;
  number: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  paymentMethod: string;
  status: OrderStatus;
  address?: Address;
}

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'delivering'
  | 'delivered';

export interface PaymentCard {
  name: string;
  number: string;
  expiry: string;
  cvv: string;
  brand: string;
}

export interface User {
  name: string;
  email: string;
  whatsapp: string;
  passwordHash: string;
}

export type SortOption = 'relevance' | 'name' | 'price-asc' | 'price-desc' | 'newest' | 'bestseller';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
