import CategoryFilter from '../../molecules/CategoryFilter'
import PriceRangeFilter from '../../molecules/PriceRangeFilter';
import BrandFilter from '../../molecules/BrandFilter';
import type { FilterState } from '../../types';

interface Props {
  filters: FilterState;
  availableBrands: string[];
  onFilterChange: (key: keyof FilterState, value: string | string[] | number) => void;
  onClear: () => void;
}

export default function FilterPanel({
  filters, availableBrands, onFilterChange, onClear
}: Props) {
  return (
    <aside className="w-64 shrink-0 space-y-6 p-4 border-r border-[#E5E5E5] min-h-screen">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">Filters</h2>
        <button onClick={onClear} className="text-xs text-blue-600 hover:underline">
          Clear all
        </button>
      </div>
      <CategoryFilter
        selected={filters.category}
        onChange={(v) => onFilterChange('category', v)}
      />
      <PriceRangeFilter
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onChange={(key, v) => onFilterChange(key, v)}
      />
      <BrandFilter
        brands={availableBrands}
        selected={filters.brands}
        onChange={(v) => onFilterChange('brands', v)}
      />
    </aside>
  );
}