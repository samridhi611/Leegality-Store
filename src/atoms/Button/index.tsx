import type { ButtonProps } from './Button.types';

const variants = {
  primary: 'bg-[#FFD814] hover:bg-[#F7CA00] text-black border border-[#FCD200] shadow-sm',
  secondary: 'bg-[#F0F2F2] hover:bg-[#E3E6E6] text-black border border-[#D5D9D9]',
  ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 border border-transparent',
  link: 'bg-transparent text-[#007185] hover:text-[#C7511F] hover:underline border-none p-0',
};

const sizes = {
  sm: 'text-xs px-3 py-1',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-6 py-2.5',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2 rounded font-medium
        transition-colors duration-150 cursor-pointer
        disabled:opacity-60 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading && (
        <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}