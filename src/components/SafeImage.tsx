import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E6F6EC] via-[#F4FAF6] to-[#D1FAE5] dark:from-[#162720] dark:via-[#13211B] dark:to-[#1C3329] text-[#15803D] dark:text-[#A7F3D0] p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 opacity-80" aria-hidden="true" />
        <span className="text-sm font-medium max-w-[24ch]">
          {fallbackTitle ?? alt}
        </span>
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
