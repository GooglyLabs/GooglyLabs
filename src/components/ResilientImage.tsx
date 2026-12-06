import { useState, type ReactNode } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: ReactNode;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackIcon,
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#111827] via-[#182235] to-[#0B101B] text-white'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-[#111827]'
        } ${className}`}
      >
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            darkSurface ? 'bg-white/10 text-[#39E600]' : 'bg-[#111827] text-[#39E600]'
          }`}
        >
          {fallbackIcon ?? <Layers className="h-6 w-6" aria-hidden="true" />}
        </div>
        {fallbackTitle && (
          <p className="text-sm font-medium tracking-tight opacity-85">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
