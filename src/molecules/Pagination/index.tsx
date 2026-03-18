import { PAGE_SIZE } from '../../constants';

interface Props {
  total: number;
  page: number;
  isFetching?: boolean;
  onPageChange: (page: number) => void;
}

export default function Pagination({ total, page, isFetching, onPageChange }: Props) {
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | 'ellipsis')[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= 2) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== 'ellipsis') {
        pages.push('ellipsis');
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      {isFetching && (
        <span className="text-xs text-gray-400 mr-2 animate-pulse">Loading...</span>
      )}
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1.5 text-sm border border-[#D5D9D9] rounded hover:bg-[#F0F2F2] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        ← Prev
      </button>

      {getPages().map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`e-${i}`} className="px-2 text-gray-400">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-3 py-1.5 text-sm border rounded transition-colors ${
              p === page
                ? 'bg-[#E3E6E6] border-[#8D9696] font-bold'
                : 'border-[#D5D9D9] hover:bg-[#F0F2F2]'
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1.5 text-sm border border-[#D5D9D9] rounded hover:bg-[#F0F2F2] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next →
      </button>
    </div>
  );
}