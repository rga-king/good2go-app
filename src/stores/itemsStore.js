import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialItems, sortingOptions } from '../lib/constants';

export const useItemStore = create(
  persist(
    (set) => ({
      items: initialItems,
      sortBy: sortingOptions[0],

      updateSortBy: (newSortBy) => {
        set(() => ({ sortBy: newSortBy }));
      },

      addItem: (itemText) => {
        const newItem = {
          id: Date.now(),
          name: itemText,
          packed: false
        };
        set((state) => ({ items: [...state.items, newItem] }));
      },

      deleteItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId)
        }));
      },

      toggleItem: (itemId) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId ? { ...item, packed: !item.packed } : item
          )
        }));
      },

      removeAllItems: () => {
        set(() => ({ items: [] }));
      },

      resetToInitialItems: () => {
        set(() => ({ items: initialItems, sortBy: sortingOptions[0] }));
      },

      markAllAsComplete: () => {
        set((state) => ({
          items: state.items.map((item) => ({ ...item, packed: true }))
        }));
      },

      markAllAsIncomplete: () => {
        set((state) => ({
          items: state.items.map((item) => ({ ...item, packed: false }))
        }));
      }
    }),
    {
      name: 'items'
    }
  )
);
