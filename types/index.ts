/**
 * Core TypeScript types for the luxury e-commerce store
 */

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  images: string[];
  price: number;
  originalPrice?: number;
  slug: string;
  category: string;
  tags: string[];
  inStock: boolean;
  variants?: ProductVariant[];
  sku: string;
  collection?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  option: string; // e.g., "Size", "Color"
  value: string; // e.g., "S", "Black"
  priceModifier?: number;
  inStock: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  variant?: ProductVariant;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}

export interface CheckoutData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  totalPrice: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  customerEmail: string;
  createdAt: string;
  estimatedDelivery?: string;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  products: Product[];
  featured?: boolean;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  addresses: Address[];
  orders: Order[];
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}
