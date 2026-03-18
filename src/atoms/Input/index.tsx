import type { InputProps } from './Input.types';

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-gray-600">{label}</label>}
      <input
        className={`
          border rounded px-3 py-1.5 text-sm outline-none
          border-[#D5D9D9] focus:border-[#E77600] focus:ring-2 focus:ring-[#E77600]/20
          transition-all duration-150
          ${error ? 'border-red-500' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}