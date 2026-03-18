import { API_BASE_URL } from '../constants';
import type { Product, ProductsResponse, Category } from '../types';

// ─── Common fetcher ────────────────────────────────────────────────────────
const fetcher = async <T>(endpoint: string): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    // Structured error with status code for consumers to handle
    throw new Error(
      JSON.stringify({
        status: response.status,
        message: `API Error: ${response.statusText}`,
        endpoint,
      })
    );
  }

  return response.json() as Promise<T>;
};

// ─── API functions ───────────────────────────────────────────────────────────

export const getProducts = (
  limit: number,
  skip: number
): Promise<ProductsResponse> =>
  fetcher<ProductsResponse>(`/products?limit=${limit}&skip=${skip}`);

export const getCategories = (): Promise<Category[]> =>
  fetcher<Category[]>('/products/categories');

export const getProductsByCategory = (
  category: string
): Promise<ProductsResponse> =>
  fetcher<ProductsResponse>(`/products/category/${category}`);

export const getProductById = (id: string): Promise<Product> =>
  fetcher<Product>(`/products/${id}`);

export const searchProducts = (
  query: string,
  limit: number,
  skip: number
): Promise<ProductsResponse> =>
  fetcher<ProductsResponse>(
    `/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
  );