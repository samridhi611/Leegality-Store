import { useQuery } from '@tanstack/react-query';
import { getProducts, getProductsByCategory , searchProducts} from '../api/products';
import { QUERY_KEYS, QUERY_CONFIG, PAGE_SIZE } from '../constants';
import type { FilterState } from '../types';
import { applyClientFilters , extractUniqueBrands} from '../utils/filterHelpers.ts';
import { useMemo } from 'react';

export function useProducts(filters: FilterState) {
  const { category, minPrice, maxPrice, brands, page , search} = filters;

  // ── Server-side: category fetch OR paginated all-products fetch
    const query = useQuery({
    queryKey: search
      ? [QUERY_KEYS.products, 'search', search, page]
      : category
      ? [QUERY_KEYS.productsByCategory, category]
      : [QUERY_KEYS.products, page],

    queryFn: () => {
      if (search) return searchProducts(search, PAGE_SIZE, (page - 1) * PAGE_SIZE);
      if (category) return getProductsByCategory(category);
      return getProducts(PAGE_SIZE, (page - 1) * PAGE_SIZE);
    },

    staleTime: QUERY_CONFIG.staleTime,
    gcTime: QUERY_CONFIG.gcTime,
    retry: QUERY_CONFIG.retry,
    refetchOnWindowFocus: QUERY_CONFIG.refetchOnWindowFocus,
    placeholderData: (prev) => prev,
  });

  // ── Client-side: price + brand filtering on top of API results
  const filteredProducts = useMemo(
    () =>
      applyClientFilters(query.data?.products ?? [], {
        minPrice,
        maxPrice,
        brands,
      }),
    [query.data?.products, minPrice, maxPrice, brands]
  );

  // ── Brands derived from current product set (not filtered set)
  const availableBrands = useMemo(
    () => extractUniqueBrands(query.data?.products ?? []),
    [query.data?.products]
  );

  // ── Total for pagination
  // When category is selected: use filtered count (client-side)
  // When no category: use API total (server-side pagination)
  const total = category
    ? filteredProducts.length
    : query.data?.total ?? 0;

  return {
    products: filteredProducts,
    availableBrands,
    total,
    isLoading: query.isLoading,
    isFetching: query.isFetching,   // for subtle loading indicator on page change
    isError: query.isError,
    error: query.error,
  };
}