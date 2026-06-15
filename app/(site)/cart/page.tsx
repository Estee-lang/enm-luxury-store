"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { Trash2, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, totalPrice, totalQuantity, removeItem, updateQuantity, isEmpty } = useCart();

  if (isEmpty) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart</h1>
        <p className="text-gray-600 text-lg mb-8">Your cart is empty</p>
        <Link
          href="/products"
          className="inline-flex items-center px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft className="mr-2" size={20} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 rounded-none">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-6 border-b border-gray-200 last:border-b-0"
              >
                <div className="w-24 h-24 bg-gray-200 rounded-none flex-shrink-0">
                  <img
                    src={item.image || "/placeholder.png"}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-2">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 w-fit">
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="px-4 py-1">{item.quantity}</span>
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-none sticky top-20">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalQuantity} items)</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <div className="flex justify-between text-lg font-semibold text-gray-900 mb-6">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <button className="w-full py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-semibold mb-3">
              Proceed to Checkout
            </button>
            <Link
              href="/products"
              className="block text-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
