'use client';

import Image from 'next/image';
import { useState } from 'react';

interface OptimizedImageComponentProps {
  src: string;
  alt: string;
  title: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

/**
 * Componente de imagem otimizado com next/image
 * 
 * Benefícios:
 * - Lazy loading automático
 * - WebP com fallback
 * - Responsive images (srcset)
 * - Blur placeholder
 * - Lazy hydration
 * 
 * Uso:
 * <OptimizedImageComponent
 *   src="/images/hero.webp"
 *   alt="Hero section"
 *   title="Hero"
 *   priority={true}
 * />
 */
export function OptimizedImageComponent({
  src,
  alt,
  title,
  width = 800,
  height = 600,
  priority = false,
}: OptimizedImageComponentProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg"
      style={{
        aspectRatio: `${width} / ${height}`,
      }}
    >
      <Image
        src={src}
        alt={`${title}: ${alt}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
        quality={85}
        priority={priority}
        placeholder="blur"
        blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect fill='%23f3f4f6' width='800' height='600'/%3E%3C/svg%3E"
        onLoadingComplete={() => setIsLoading(false)}
        style={{
          objectFit: 'cover',
          opacity: isLoading ? 0.5 : 1,
          transition: 'opacity 0.3s ease-in-out',
        }}
      />

      {/* Loading indicator */}
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.1)',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              border: '3px solid rgba(255,255,255,0.3)',
              borderTopColor: 'white',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default OptimizedImageComponent;
