import type { Product } from '../../types';
import ProductCard from '../../molecules/ProductCard';

interface Props {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
}

export default function ProductGrid({ products, isLoading, isError }: Props) {
  if (isLoading) return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="border rounded-xl h-64 animate-pulse bg-gray-100" />
      ))}
    </div>
  );

  if (isError) return (
    <div className="text-center py-20 text-red-500">
      Something went wrong. Please try again.
    </div>
  );

  if (products.length === 0) return (
    <div className="text-center py-20 text-gray-400">
      No products match your filters.
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

// import ProductCard from '../../molecules/ProductCard';
// import Skeleton from '../../atoms/Skeleton';
// import ErrorMessage from '../../atoms/ErrorMessage';
// import type { Product } from '../../types';

// interface Props {
//   products: Product[];
//   isLoading: boolean;
//   isError: boolean;
// }

// export default function ProductGrid({ products, isLoading, isError }: Props) {
//   if (isLoading) return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
//       {Array.from({ length: 12 }).map((_, i) => (
//         <div key={i} className="flex flex-col gap-2">
//           <Skeleton className="h-52 w-full" />
//           <Skeleton className="h-4 w-3/4" />
//           <Skeleton className="h-4 w-1/2" />
//           <Skeleton className="h-5 w-1/3" />
//         </div>
//       ))}
//     </div>
//   );

//   if (isError) return (
//     <ErrorMessage message="Failed to load products. Please try again." />
//   );

//   if (products.length === 0) return (
//     <div className="flex flex-col items-center justify-center py-20 text-center">
//       <p className="text-2xl mb-2">🔍</p>
//       <p className="text-gray-600 font-medium">No results found</p>
//       <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
//     </div>
//   );

//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
//       {products.map((p) => <ProductCard key={p.id} product={p} />)}
//     </div>
//   );
// }