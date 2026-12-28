import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartItem, Product } from "../types/product";

type Cart = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  updateQuantity: (id: number, quantity: number) => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "product-browser-cart";

function localCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(localCart);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  function addToCart(product: Product) {
    const found = items.find((item) => item.product.id === product.id);
    if (found) {
      updateQuantity(product.id, found.quantity + 1);
    } else {
      setItems([...items, { product, quantity: 1 }]);
    }
  }

  function updateQuantity(id: number, quantity: number) {
    if (quantity <= 0) {
      setItems(items.filter((item) => item.product.id !== id));
    } else {
      setItems(items.map((item) =>
        item.product.id === id ? { ...item, quantity } : item
      ));
    }
  }

  return (
    <CartContext.Provider value={{ items, addToCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext)!;
}