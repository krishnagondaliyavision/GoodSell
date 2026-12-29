import { describe, it, expect } from "vitest";
import { calculateCartTotal, calculateCartCount } from "../utils/cartUtils";
import type { CartItem } from "../types/product";

// small helper: makes a cart item with only what the maths needs
function item(price: number, quantity: number): CartItem {
  return { product: { price }, quantity } as CartItem;
}

describe("cartUtils", () => {
  it("returns 0 for an empty cart", () => {
    expect(calculateCartTotal([])).toBe(0);
    expect(calculateCartCount([])).toBe(0);
  });

  it("multiplies price by quantity", () => {
    expect(calculateCartTotal([item(100, 3)])).toBe(300);
  });

  it("adds up different products", () => {
    const items = [item(500, 2), item(25.5, 1)];

    expect(calculateCartTotal(items)).toBeCloseTo(1025.5);
    expect(calculateCartCount(items)).toBe(3);
  });

  it("handles decimal prices", () => {
    expect(calculateCartTotal([item(9.99, 3)])).toBeCloseTo(29.97);
  });
});