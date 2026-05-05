'use client';

import { useEffect, useState } from 'react';

interface LoadingSkeletonProps {
  type?: 'card' | 'grid' | 'timeline' | 'text';
  count?: number;
}

export function LoadingSkeleton({
  type = 'card',
  count = 3,
}: LoadingSkeletonProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const shimmerClass = prefersReducedMotion
    ? 'bg-gradient-to-r from-gray-200 to-gray-100'
    : 'bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer';

  if (type === 'card') {
    return (
      <div className="space-y-6">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="space-y-4 rounded-lg overflow-hidden"
          >
            {/* Image placeholder */}
            <div className={`w-full h-48 rounded-lg ${shimmerClass}`} />

            {/* Title placeholder */}
            <div className={`h-6 w-3/4 rounded ${shimmerClass}`} />

            {/* Description placeholder */}
            <div className="space-y-2">
              <div className={`h-4 w-full rounded ${shimmerClass}`} />
              <div className={`h-4 w-5/6 rounded ${shimmerClass}`} />
            </div>

            {/* Button placeholder */}
            <div className={`h-10 w-32 rounded ${shimmerClass}`} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="space-y-4">
            <div className={`w-full h-40 rounded-lg ${shimmerClass}`} />
            <div className={`h-5 w-3/4 rounded ${shimmerClass}`} />
            <div className={`h-4 w-full rounded ${shimmerClass}`} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'timeline') {
    return (
      <div className="space-y-8">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex gap-4">
            {/* Timeline dot */}
            <div className={`w-4 h-4 rounded-full mt-2 flex-shrink-0 ${shimmerClass}`} />

            {/* Content */}
            <div className="space-y-3 flex-1">
              <div className={`h-5 w-1/3 rounded ${shimmerClass}`} />
              <div className={`h-4 w-full rounded ${shimmerClass}`} />
              <div className={`h-4 w-2/3 rounded ${shimmerClass}`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`h-4 rounded ${shimmerClass}`}
            style={{
              width: i === count - 1 ? '80%' : '100%',
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}

export default LoadingSkeleton;
