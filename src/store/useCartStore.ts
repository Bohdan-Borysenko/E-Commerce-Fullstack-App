import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  searchQuery: string; // Для живого поиска
  setSearchQuery: (query: string) => void; // Функция обновления поиска
  addToCart: (product: any) => void;
  decrementQuantity: (id: number) => void; // "Минус" товар
  removeItem: (id: number) => void; // Удалить всю позицию
  clearCart: () => void;
  getTotalItems: () => number;
  getCartTotal: () => number; // Общая сумма в $
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      searchQuery: '',

      // 1. Поиск
      setSearchQuery: (query) => set({ searchQuery: query }),

      // 2. Добавление (Плюс)
      addToCart: (product) => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === product.id);
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        });
      },

      // 3. Уменьшение (Минус)
      decrementQuantity: (id) => set((state) => ({
        cart: state.cart.map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ),
      })),

      // 4. Удаление
      removeItem: (id) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== id),
      })),

      clearCart: () => set({ cart: [] }),

      // Подсчет количества штук
      getTotalItems: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.quantity, 0);
      },

      // Подсчет итоговой суммы
      getCartTotal: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);