import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';
import type { FilterState } from '../types';

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FilterState = {
    category: searchParams.get('category') ?? '',
    minPrice: searchParams.get('minPrice') ?? '',
    maxPrice: searchParams.get('maxPrice') ?? '',
    brands: searchParams.get('brands')
      ? searchParams.get('brands')!.split(',')
      : [],
    page: Number(searchParams.get('page')) || 1,
    search: searchParams.get('search') ?? '', // 👈 add this
  };

  // useCallback — stable reference, won't cause re-renders in children
  const setFilter = useCallback(
    (key: keyof FilterState, value: string | string[] | number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);

        if (key === 'brands' && Array.isArray(value)) {
          value.length > 0
            ? next.set('brands', value.join(','))
            : next.delete('brands');
        } else {
          const str = String(value);
          str ? next.set(key, str) : next.delete(key);
        }

        // Always reset to page 1 when any filter changes (not when page itself changes)
        if (key !== 'page') next.set('page', '1');

        return next;
      });
    },
    [setSearchParams]
  );

  const clearFilters = useCallback(
    () => setSearchParams({}),
    [setSearchParams]
  );

  return { filters, setFilter, clearFilters };
}