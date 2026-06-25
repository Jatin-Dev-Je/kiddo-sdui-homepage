import { create } from "zustand";

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CartState {
  items: Record<string, CartItem>;
  totalCount: number;
  // Mutations are intentionally narrow — each one is a single user intent
  // (tap +, tap -, tap "remove"), not a generic "set quantity" sink. Easier
  // to reason about render isolation, and matches the action surface a real
  // Q-commerce cart would expose.
  addItem: (product: { id: string; name: string; price: number }) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},
  totalCount: 0,
  addItem: (product) =>
    set((state) => {
      const existing = state.items[product.id];

      return {
        items: {
          ...state.items,
          [product.id]: existing ? { ...existing, qty: existing.qty + 1 } : { ...product, qty: 1 },
        },
        totalCount: state.totalCount + 1,
      };
    }),
  decrementItem: (productId) =>
    set((state) => {
      const existing = state.items[productId];
      if (!existing) {
        return state;
      }
      // Last unit → remove the row entirely so the stepper collapses back to "Add".
      if (existing.qty <= 1) {
        const { [productId]: _removed, ...rest } = state.items;
        return { items: rest, totalCount: Math.max(0, state.totalCount - 1) };
      }
      return {
        items: { ...state.items, [productId]: { ...existing, qty: existing.qty - 1 } },
        totalCount: Math.max(0, state.totalCount - 1),
      };
    }),
  removeItem: (productId) =>
    set((state) => {
      const existing = state.items[productId];
      if (!existing) {
        return state;
      }
      const { [productId]: _removed, ...rest } = state.items;
      return { items: rest, totalCount: Math.max(0, state.totalCount - existing.qty) };
    }),
  clearCart: () => set({ items: {}, totalCount: 0 }),
}));
