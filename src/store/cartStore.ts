import { create } from 'zustand';
import { ItemCarrito } from '@/types';

interface CartState {
  items: ItemCarrito[];
  addItem: (item: ItemCarrito) => void;
  removeItem: (inventarioId: string) => void;
  updateQuantity: (inventarioId: string, cantidad: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => {
    set((state) => {
      const existingItem = state.items.find(i => i.inventarioId === item.inventarioId);
      if (existingItem) {
        return {
          items: state.items.map(i =>
            i.inventarioId === item.inventarioId
              ? { ...i, cantidad: i.cantidad + item.cantidad }
              : i
          )
        };
      }
      return { items: [...state.items, item] };
    });
  },
  removeItem: (inventarioId) => {
    set((state) => ({
      items: state.items.filter(i => i.inventarioId !== inventarioId)
    }));
  },
  updateQuantity: (inventarioId, cantidad) => {
    set((state) => ({
      items: state.items.map(i =>
        i.inventarioId === inventarioId ? { ...i, cantidad } : i
      )
    }));
  },
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    return get().items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
  }
}));
