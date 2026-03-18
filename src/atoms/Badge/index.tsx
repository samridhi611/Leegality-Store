export interface BadgeProps {
  label: string;
  variant?: 'orange' | 'red' | 'green' | 'gray';
}

const variants = {
  orange: 'bg-[#FF9900] text-white',
  red: 'bg-red-600 text-white',
  green: 'bg-green-600 text-white',
  gray: 'bg-gray-200 text-gray-700',
};

export default function Badge({ label, variant = 'orange' }: BadgeProps) {
  return (
    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${variants[variant]}`}>
      {label}
    </span>
  );
}