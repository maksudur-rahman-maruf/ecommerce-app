'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      shippingAddress: null,
      paymentMethod: 'Cash on Delivery',

      addToCart: (product, qty = 1) => {
        const items = get().cartItems;
        const exists = items.find((i) => i._id === product._id);
        if (exists) {
          set({ cartItems: items.map((i) => i._id === product._id ? { ...i, qty: i.qty + qty } : i) });
        } else {
          set({ cartItems: [...items, { ...product, qty }] });
        }
      },

      removeFromCart: (id) => set({ cartItems: get().cartItems.filter((i) => i._id !== id) }),

      updateQty: (id, qty) => {
        if (qty <= 0) {
          set({ cartItems: get().cartItems.filter((i) => i._id !== id) });
        } else {
          set({ cartItems: get().cartItems.map((i) => i._id === id ? { ...i, qty } : i) });
        }
      },

      clearCart: () => set({ cartItems: [] }),

      setShippingAddress: (addr) => set({ shippingAddress: addr }),
      setPaymentMethod: (method) => set({ paymentMethod: method }),

      get totalItems() { return get().cartItems.reduce((a, i) => a + i.qty, 0); },
      get totalPrice() { return get().cartItems.reduce((a, i) => a + i.price * i.qty, 0); },
    }),
    { name: 'cart-storage' }
  )
);
