import { create } from 'zustand';

const useCounterStore = create((set) => ({
    items: [],
    updateQuantity: (itemId, change) => 
        set((state) => ({
            items: state.items.map(item =>
                item.id === itemId 
                    ? { ...item, quantity: Math.max(0, (item.quantity || 0) + change) }
                    : item
            )
        })),
    fetchItems: async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products?limit=5");
            const data = await response.json();
            // Initialize each item with quantity: 0
            const itemsWithQuantity = data.map(item => ({ ...item, quantity: 0 }));
            set({ items: itemsWithQuantity });
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    }
}));

export default useCounterStore;