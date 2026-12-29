import { useEffect, useState } from 'react';
import { Utensils } from 'lucide-react';
import '../styles/food-image.css';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function FoodImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`food-image-fallback ${className}`}
      >
        <Utensils className="food-image-fallback__icon" strokeWidth={1.5} />
        <span className="food-image-fallback__label">
          {fallbackLabel || alt}
        </span>
        <span className="food-image-fallback__brand">
          Rumah Makan Serasa
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={(event) => {
        console.error('Gagal memuat gambar:', {
          src,
          actualSrc: event.currentTarget.currentSrc,
          alt,
        });
        setHasError(true);
      }}
      className={className}
    />
  );
}
