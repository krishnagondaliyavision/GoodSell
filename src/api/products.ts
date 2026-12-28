import type {Product} from "../types/product";

const BASE_URL = "https://dummyjson.com";

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch (`${BASE_URL}/products?limit=100`);
  if(!res.ok){
    throw new Error("Failed to fetch products");
  }
  const data = await res.json();
  return data.products;
}

export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  const data = await res.json();
  return data;
}

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/category-list`);
  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }
  return res.json();
}