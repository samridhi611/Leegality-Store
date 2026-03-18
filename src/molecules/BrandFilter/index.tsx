interface Props {
  brands: string[];
  selected: string[];
  onChange: (brands: string[]) => void;
}

export default function BrandFilter({ brands, selected, onChange }: Props) {
  const toggle = (brand: string) =>
    onChange(
      selected.includes(brand)
        ? selected.filter((b) => b !== brand)
        : [...selected, brand]
    );

  if (brands.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-2">Brand</h3>
      <ul className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
        {brands.map((brand) => (
          <li key={brand} className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`brand-${brand}`}
              checked={selected.includes(brand)}
              onChange={() => toggle(brand)}
              className="w-3.5 h-3.5 accent-[#E77600] cursor-pointer"
            />
            <label
              htmlFor={`brand-${brand}`}
              className="text-sm text-gray-700 cursor-pointer hover:text-[#C7511F]"
            >
              {brand}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}