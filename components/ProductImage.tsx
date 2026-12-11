'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { HardwareVisual, HardwareVisualVariant } from './HardwareVisual';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fit?: 'contain' | 'cover';
  priority?: boolean;
  sizes?: string;
}

function getVisualVariant(src: string): HardwareVisualVariant | null {
  if (src === 'visual:doorbell') return 'doorbell';
  if (src === 'visual:street-light') return 'street-light';
  if (src === 'visual:fire-ball') return 'fire-ball';
  return null;
}

export function ProductImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fit = 'contain',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  const visualVariant = getVisualVariant(src);
  if (visualVariant) {
    return (
      <div className={`relative overflow-hidden ${containerClassName}`}>
        <HardwareVisual variant={visualVariant} alt={alt} className={className} />
      </div>
    );
  }

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 bg-surface-container border border-outline-subtle text-on-surface-muted p-4 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Cpu className="w-8 h-8 text-accent/80" aria-hidden="true" />
        <span className="font-mono text-mono-sm text-center text-on-surface-muted max-w-[200px] truncate">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      />
    </div>
  );
}
