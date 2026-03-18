import type { RatingProps } from './Rating.types';

export default function Rating({ value, count, showCount = true, size = 'sm' }: RatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(value);
    const partial = !filled && i < value;
    return { filled, partial };
  });

  const starSize = size === 'sm' ? 'text-sm' : 'text-base';

  return (
    <div className="flex items-center gap-1">
      <div className={`flex ${starSize}`}>
        {stars.map((star, i) => (
          <span
            key={i}
            className={
              star.filled
                ? 'text-[#FF9900]'
                : star.partial
                ? 'text-[#FF9900] opacity-60'
                : 'text-gray-300'
            }
          >
            ★
          </span>
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-[#007185] hover:text-[#C7511F] cursor-pointer">
          {count.toLocaleString()}
        </span>
      )}
      {showCount && count === undefined && (
        <span className="text-xs text-[#007185]">{value.toFixed(1)}</span>
      )}
    </div>
  );
}