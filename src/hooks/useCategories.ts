import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../api/products';
import { QUERY_KEYS, QUERY_CONFIG } from '../constants';

export function useCategories() {
  const { data, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.categories],
    queryFn: getCategories,
    staleTime: Infinity,           // categories never change — cache forever
    gcTime: QUERY_CONFIG.gcTime,
    retry: QUERY_CONFIG.retry,
  });

  return {
    categories: data ?? [],
    isLoading,
    isError,
  };
}