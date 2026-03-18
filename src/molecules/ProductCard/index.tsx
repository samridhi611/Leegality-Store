import { Link } from 'react-router-dom';
import type { ProductCardProps } from './ProductCard.types';
import Rating from '../../atoms/Rating';
import Badge from '../../atoms/Badge';


export default function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = product.discountPercentage
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white border border-gray-200 rounded hover:shadow-lg transition-shadow duration-200 overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative bg-[#F7F8F8] p-4 flex items-center justify-center h-52">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
          {product.discountPercentage > 5 && (
            <div className="absolute top-2 left-2">
              <Badge label={`-${Math.round(product.discountPercentage)}%`} variant="red" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col gap-1.5 flex-1">
          <p className="text-sm text-gray-900 font-medium line-clamp-2 leading-snug group-hover:text-[#C7511F]">
            {product.title}
          </p>

          <Rating value={product.rating} />

          {/* Price */}
          <div className="mt-auto pt-2">
            {discountedPrice ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs text-gray-500 line-through">${product.price}</span>
                <span className="text-lg font-bold text-[#B12704]">${discountedPrice}</span>
              </div>
            ) : (
              <span className="text-lg font-bold text-[#B12704]">${product.price}</span>
            )}
            <p className="text-xs text-[#007600] font-medium">
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}