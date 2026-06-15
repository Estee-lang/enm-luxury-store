import { create } from "zustand";
import { CartItem, Cart } from "@/types";

interface CartStore {
  cart: Cart;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalQuantity: () => number;
}

const initialCart: Cart = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: initialCart,

  addItem: (item: CartItem) => {
    const { cart } = get();
    const existingItem = cart.items.find((ci) => ci.id === item.id);

    let updatedItems: CartItem[];
    if (existingItem) {
      updatedItems = cart.items.map((ci) =>
        ci.id === item.id ? { ...ci, quantity: ci.quantity + item.quantity } : ci
      );
    } else {
      updatedItems = [...cart.items, item];
    }

    const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
    const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

    set({
      cart: {
        items: updatedItems,
        totalPrice,
        totalQuantity,
      },
    });
  },

  removeItem: (itemId: string) => {
    const { cart } = get();
    const updatedItems = cart.items.filter((ci) => ci.id !== itemId);
    const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
    const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

    set({
      cart: {
        items: updatedItems,
        totalPrice,
        totalQuantity,
      },
    });
  },

  updateQuantity: (itemId: string, quantity: number) => {
    const { cart } = get();
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }

    const updatedItems = cart.items.map((ci) =>
      ci.id === itemId ? { ...ci, quantity } : ci
    );
    const totalPrice = updatedItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
    const totalQuantity = updatedItems.reduce((sum, ci) => sum + ci.quantity, 0);

    set({
      cart: {
        items: updatedItems,
        totalPrice,
        totalQuantity,
      },
    });
  },

  clearCart: () => {
    set({ cart: initialCart });
  },

  getTotalPrice: () => {
    return get().cart.totalPrice;
  },

  getTotalQuantity: () => {
    return get().cart.totalQuantity;
  },
}));
