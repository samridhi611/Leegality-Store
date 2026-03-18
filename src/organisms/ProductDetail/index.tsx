import type { Product } from '../../types';
import Rating from '../../atoms/Rating';
import Badge from '../../atoms/Badge';
import Button from '../../atoms/Button';

interface Props {
  product: Product;
}

export default function ProductDetail({ product }: Props) {
  const discountedPrice = product.discountPercentage
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div className="grid md:grid-cols-2 gap-10">
      {/* Image gallery */}
      <div className="space-y-3">
        <div className="bg-[#F7F8F8] rounded-xs p-6 flex items-center justify-center h-96 border border-[#E7E7E7]">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        {product.images?.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.title} ${i + 1}`}
                className="h-16 w-16 object-contain border rounded bg-[#F7F8F8] p-1 cursor-pointer hover:border-[#E77600] transition-colors shrink-0"
              />
            ))}
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="space-y-4">
        <div>
          <p className="text-xs text-[#007185] uppercase tracking-wide">{product.category}</p>
          <h1 className="text-xl font-medium text-gray-900 mt-1 leading-snug">{product.title}</h1>
          <p className="text-sm text-gray-500 mt-1">by <span className="text-[#007185] hover:text-[#C7511F] cursor-pointer">{product.brand}</span></p>
        </div>

        <div className="flex items-center gap-2 pb-3 border-b border-gray-200">
          <Rating value={product.rating} showCount />
        </div>

        {/* Price block */}
        <div className="space-y-1">
          {discountedPrice ? (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-medium text-[#B12704]">${discountedPrice}</span>
                <Badge label={`Save ${Math.round(product.discountPercentage)}%`} variant="red" />
              </div>
              <p className="text-sm text-gray-500">
                List Price: <span className="line-through">${product.price}</span>
              </p>
            </>
          ) : (
            <span className="text-3xl font-medium text-[#B12704]">${product.price}</span>
          )}
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-3">
          <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
          <p className={`text-sm font-medium ${product.stock > 0 ? 'text-[#007600]' : 'text-red-600'}`}>
            {product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Button variant="primary" size="lg" fullWidth>
            Add to Cart
          </Button>
          <Button variant="secondary" size="lg" fullWidth>
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}