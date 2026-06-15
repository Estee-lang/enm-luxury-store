import { useCartStore } from "@/store/cart";
import { CartItem } from "@/types";

export const useCart = () => {
  const { cart, addItem, removeItem, updateQuantity, clearCart } = useCartStore();

  return {
    items: cart.items,
    totalPrice: cart.totalPrice,
    totalQuantity: cart.totalQuantity,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isEmpty: cart.items.length === 0,
  };
};
