import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  isPortrait?: boolean;
  objectPosition?: 'top' | 'center' | 'upper-center';
  fit?: 'cover' | 'contain-ambient';
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  isPortrait = true,
  objectPosition,
  fit = 'cover',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  const resolvedPosition =
    objectPosition === 'center'
      ? 'object-center'
      : objectPosition === 'upper-center'
        ? 'object-[50%_20%]'
        : objectPosition === 'top'
          ? 'object-top'
          : isPortrait
            ? 'object-top'
            : 'object-center';

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1B44] via-[#061230] to-[#0E2459] text-center p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#38BDF8]/30 bg-[#0E2459]/70 flex items-center justify-center mb-3">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M12 3v18M5 9h14" strokeLinecap="round" />
          </svg>
        </div>
        {fallbackTitle && (
          <p className="font-serif italic text-lg text-[#DBEAFE]/90 max-w-xs">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  if (fit === 'contain-ambient') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#061230]">
        {/* Ambient blurred backdrop matching the photo's own palette */}
        <img
          src={src}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45 pointer-events-none"
        />
        <div className="absolute inset-0 bg-[#061230]/25 pointer-events-none" />

        {/* Full, uncropped, centered image */}
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setHasError(true)}
          className={`relative z-10 w-full h-full object-contain object-center ${className}`}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'eager'}
      onError={() => setHasError(true)}
      className={`object-cover ${resolvedPosition} ${className}`}
    />
  );
}
