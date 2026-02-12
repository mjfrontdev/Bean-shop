import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          return { items: [...state.items, { ...product, quantity }] };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(0, quantity) } : i
          ).filter((i) => i.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        let total = 0;
        useCartStore.getState().items.forEach((item) => {
          const price = item.discount ? Math.round(item.price * (1 - item.discount / 100)) : item.price;
          total += price * item.quantity;
        });
        return total;
      },
      getCount: () => useCartStore.getState().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'bean-shop-cart' }
  )
);
