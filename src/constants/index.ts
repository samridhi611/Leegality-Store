export const PAGE_SIZE = 12;
export const API_BASE_URL = "https://dummyjson.com";

export const QUERY_KEYS = {
  products: "products",
  productsByCategory: "productsByCategory",
  categories: "categories",
  productDetail: "productDetail",
  search: "search",
} as const;

export const QUERY_CONFIG = {
  staleTime: 1000 * 60 * 5, // 5 min — products don't change often
  gcTime: 1000 * 60 * 10, // 10 min — keep in cache after unmount
  retry: 1, // retry once on failure
  refetchOnWindowFocus: false, // don't refetch when tab regains focus
} as const;
