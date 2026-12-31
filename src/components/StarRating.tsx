import { Star } from 'lucide-react';

interface StarDisplayProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export function StarDisplay({ rating, size = 'sm' }: StarDisplayProps) {
  const iconClass =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star - 0.25;
        return (
          <Star
            key={star}
            className={`${iconClass} ${
              filled
                ? 'fill-gold text-gold'
                : 'fill-parchment text-oat'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </span>
  );
}

interface StarInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

export function StarInput({
  value,
  onChange,
  label = 'Rating',
}: StarInputProps) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= value;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            onClick={() => onChange(star)}
            className="p-1 rounded-md hover:scale-110 transition-transform cursor-pointer"
          >
            <Star
              className={`w-6 h-6 transition-colors ${
                active
                  ? 'fill-gold text-gold'
                  : 'fill-transparent text-oat hover:text-gold/70'
              }`}
            />
          </button>
        );
      })}
      <span className="ml-2 text-xs font-mono text-rye">{value}/5</span>
    </div>
  );
}
