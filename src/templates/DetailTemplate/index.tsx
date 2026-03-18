import { useNavigate } from 'react-router-dom';
import ProductDetail from '../../organisms/ProductDetail';
import Button from '../../atoms/Button';
import Skeleton from '../../atoms/Skeleton';
import ErrorMessage from '../../atoms/ErrorMessage';
import type { Product } from '../../types';

interface Props {
  product?: Product;
  isLoading: boolean;
  isError: boolean;
}

export default function DetailTemplate({ product, isLoading, isError }: Props) {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <Button variant="link" onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1">
        ← Back to results
      </Button>

      {isLoading && (
        <div className="grid md:grid-cols-2 gap-10">
          <Skeleton className="h-96 w-full" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      )}

      {isError && <ErrorMessage message="Product not found or failed to load." />}
      {product && <ProductDetail product={product} />}
    </div>
  );
}