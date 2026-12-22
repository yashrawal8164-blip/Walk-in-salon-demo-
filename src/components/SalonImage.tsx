import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SalonImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F1E1C] via-[#171717] to-[#2B241D] p-6 text-center text-[#EADFD2] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B99A70]/25"
        />
        <Scissors className="mb-3 h-5 w-5 text-[#B99A70]/80" strokeWidth={1.25} aria-hidden="true" />
        {fallbackTitle && (
          <p className="font-serif text-xl font-medium tracking-wide text-[#FFFFFF]">
            {fallbackTitle}
          </p>
        )}
        {fallbackSubtitle && (
          <p className="mt-1 text-xs tracking-wide text-[#EADFD2]/70">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
