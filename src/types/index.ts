export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  brand: string;
  category: string;
  description: string;
  thumbnail: string;
  images: string[];
  stock: number;
  discountPercentage: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface FilterState {
  category: string;
  minPrice: string;
  maxPrice: string;
  brands: string[];
  page: number;
  search: string;
}

export interface ClientFilters {
  minPrice: string;
  maxPrice: string;
  brands: string[];
}