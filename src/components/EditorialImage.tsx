import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  parallax?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[16/10]',
  priority = false,
  parallax = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`group relative ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-[#0C172B]/10 bg-[#E6EDF6] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            data-parallax-img={parallax ? 'true' : undefined}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              parallax ? 'scale-[1.12] will-change-transform' : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5F7FA] p-8 text-center">
            <span className="font-display text-2xl font-semibold tracking-tight text-[#1D54B2]">
              BTA Globalˣ
            </span>
            <span className="mt-2 max-w-xs text-xs text-[#4B5B73]">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-[#4B5B73]">{caption}</figcaption>
      )}
    </figure>
  );
}
