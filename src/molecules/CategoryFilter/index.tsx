import { useCategories } from '../../hooks/useCategories';
import Skeleton from '../../atoms/Skeleton';

interface Props {
  selected: string;
  onChange: (val: string) => void;
}

export default function CategoryFilter({ selected, onChange }: Props) {
  const { categories, isLoading } = useCategories();

  if (isLoading) return (
    <div className="space-y-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-5 w-full" />
      ))}
    </div>
  );

  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-2 text-left px-2">Department</h3>
      <ul className="space-y-0.5">
        <li>
          <button
            onClick={() => onChange('')}
            className={`text-sm w-full text-left px-2 py-1 rounded transition-colors ${
              selected === ''
                ? 'font-bold text-[#C7511F]'
                : 'text-[#007185] hover:text-[#C7511F] hover:underline'
            }`}
          >
            All Departments
          </button>
        </li>
        {categories.map((cat) => (
          <li key={cat.slug}>
            <button
              onClick={() => onChange(cat.slug)}
              className={`text-sm w-full text-left px-2 py-1 rounded capitalize transition-colors ${
                selected === cat.slug
                  ? 'font-bold text-[#C7511F]'
                  : 'text-[#007185] hover:text-[#C7511F] hover:underline'
              }`}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}