import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../../api/products';
import { QUERY_KEYS, QUERY_CONFIG } from '../../constants';
import DetailTemplate from '../../templates/DetailTemplate';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data: product, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.productDetail, id],
    queryFn: () => getProductById(id!),
    staleTime: QUERY_CONFIG.staleTime,
    enabled: !!id,
  });

  return (
    <div className="min-h-screen bg-[#EAEDED]">
      <header className="bg-[#131921] text-white px-6 py-3">
        <h1 className="text-xl font-bold text-[#FF9900]">Leegality Store</h1>
      </header>
      <div className="bg-white mt-2 mx-4 rounded shadow-sm">
        <DetailTemplate product={product} isLoading={isLoading} isError={isError} />
      </div>
    </div>
  );
}