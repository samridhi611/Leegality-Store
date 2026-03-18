// import { useProducts } from '../../hooks/useProducts';
// import { useFilters } from '../../hooks/useFilters';
// import ListingTemplate from '../../templates/ListingTemplate';
// import type { FilterState } from '../../types';

// export default function ListingPage() {
//   const { filters, setFilter, clearFilters } = useFilters();
//   const { products, availableBrands, total, isLoading, isFetching, isError } =
//     useProducts(filters);

//   return (
//     <div className="min-h-screen bg-[#EAEDED]">
//       {/* Amazon-style top bar */}
//       <header className="bg-[#131921] text-white px-6 py-3 flex items-center gap-4 justify-between">
//         <h1 className="text-xl font-bold text-[#FF9900]">Leegality Store</h1>
//         <div className="flex-1 max-w-xl">
//           <div className="flex">
//             <input
//               type="text"
//               placeholder="Search products..."
//               className="flex-1 px-4 py-2 text-gray-900 text-sm rounded-l outline-none bg-white"
//             />
//             <button className="bg-[#FF9900] hover:bg-[#F7CA00] px-4 py-2 rounded-r text-black font-bold text-sm transition-colors">
//               🔍
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Breadcrumb */}
//       <div className="bg-[#232F3E] text-white px-6 py-1.5 text-xs flex items-center gap-2">
//         <span className="hover:underline cursor-pointer">All</span>
//         {filters.category && (
//           <>
//             <span>›</span>
//             <span className="capitalize">{filters.category}</span>
//           </>
//         )}
//       </div>

//       <div className="max-w-screen-xl mx-auto px-4 py-6">
//         <ListingTemplate
//           products={products}
//           total={total}
//           isLoading={isLoading}
//           isFetching={isFetching}
//           isError={isError}
//           filters={filters}
//           availableBrands={availableBrands}
//           onFilterChange={(key, value) => setFilter(key as keyof FilterState, value as string)}
//           onClear={clearFilters}
//           onPageChange={(p) => setFilter('page', p)}
//         />
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import { useProducts } from '../../hooks/useProducts';
import { useFilters } from '../../hooks/useFilters';
import ListingTemplate from '../../templates/ListingTemplate';
import type { FilterState } from '../../types';

export default function ListingPage() {
  const { filters, setFilter, clearFilters } = useFilters();
  const { products, availableBrands, total, isLoading, isFetching, isError } =
    useProducts(filters);

  // Local state for input — debounce before writing to URL
  const [searchInput, setSearchInput] = useState(filters.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilter('search', searchInput);
    }, 400); // 400ms debounce
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Sync input if URL search param changes externally (e.g. back button)
  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  return (
    <div className="min-h-screen bg-[#EAEDED]">
      <header className="bg-[#131921] text-white px-6 py-3 flex items-center gap-4 justify-between">
        <h1 className="text-xl font-bold text-[#FF9900]">Leegality Store</h1>
        <div className="flex-1 max-w-xl">
          <div className="flex">
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 px-4 py-2 text-gray-900 text-sm rounded-l outline-none bg-white"
            />
            {/* Clear button */}
            {searchInput && (
              <button
                onClick={() => setSearchInput('')}
                className="bg-white text-gray-400 hover:text-gray-700 px-2 text-lg border-l"
              >
                ✕
              </button>
            )}
            <button className="bg-[#FF9900] hover:bg-[#F7CA00] px-4 py-2 rounded-r text-black font-bold text-sm transition-colors">
              🔍
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-[#232F3E] text-white px-6 py-1.5 text-xs flex items-center gap-2">
        <span className="hover:underline cursor-pointer">All</span>
        {filters.search && <><span>›</span><span>Search: "{filters.search}"</span></>}
        {!filters.search && filters.category && (
          <><span>›</span><span className="capitalize">{filters.category}</span></>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <ListingTemplate
          products={products}
          total={total}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          filters={filters}
          availableBrands={availableBrands}
          onFilterChange={(key, value) => setFilter(key as keyof FilterState, value as string)}
          onClear={clearFilters}
          onPageChange={(p) => setFilter('page', p)}
        />
      </div>
    </div>
  );
}