import type { CartItem } from "../types/product";

export function calculateCartTotal(cartItems: CartItem[]): number {
  return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

export function calculateCartCount(cartItems: CartItem[]): number {
  return cartItems.reduce((count, item) => count + item.quantity, 0);
}