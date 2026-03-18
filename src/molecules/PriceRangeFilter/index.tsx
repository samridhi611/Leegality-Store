import Input from '../../atoms/Input';

interface Props {
  minPrice: string;
  maxPrice: string;
  onChange: (key: 'minPrice' | 'maxPrice', val: string) => void;
}

export default function PriceRangeFilter({ minPrice, maxPrice, onChange }: Props) {
  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-2 text-left px-2">Price</h3>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          placeholder="Min"
          value={minPrice}
          min={0}
          onChange={(e) => onChange('minPrice', e.target.value)}
          className="w-full"
        />
        <span className="text-gray-400 text-sm">–</span>
        <Input
          type="number"
          placeholder="Max"
          value={maxPrice}
          min={0}
          onChange={(e) => onChange('maxPrice', e.target.value)}
          className="w-full"
        />
      </div>
    </div>
  );
}