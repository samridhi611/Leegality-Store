import FilterPanel from '../../organisms/FilterPanel';
import ProductGrid from '../../organisms/ProductGrid';
import Pagination from '../../molecules/Pagination';
import type { Product, FilterState } from '../../types';

interface Props {
  products: Product[];
  total: number;
  isLoading: boolean;
  isError: boolean;
  isFetching: boolean;
  filters: FilterState;
  availableBrands: string[];
  onFilterChange: (key: keyof FilterState, value: string | string[] | number) => void;
  onClear: () => void;
  onPageChange: (page: number) => void;
}

export default function ListingTemplate({
  products, total, isLoading, isError, isFetching,
  filters, availableBrands, onFilterChange, onClear, onPageChange,
}: Props) {
  return (
    <div className="flex gap-6">
      <FilterPanel
        filters={filters}
        availableBrands={availableBrands}
        onFilterChange={onFilterChange}
        onClear={onClear}
      />
      <main className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            {isLoading ? 'Loading...' : (
              <>
                <span className="font-medium text-gray-900">{total}</span> results
                {filters.category && (
                  <span> in <span className="font-medium capitalize">{filters.category}</span></span>
                )}
              </>
            )}
          </p>
        </div>
        <ProductGrid products={products} isLoading={isLoading} isError={isError} />
        <Pagination
          total={total}
          page={filters.page}
          isFetching={isFetching}
          onPageChange={onPageChange}
        />
      </main>
    </div>
  );
}