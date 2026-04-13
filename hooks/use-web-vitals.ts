import { useEffect } from 'react';

export interface WebVital {
  name: 'LCP' | 'FID' | 'CLS' | 'FCP' | 'TTFB';
  value: number;
  id: string;
  rating: 'good' | 'needs-improvement' | 'poor';
}

const thresholds = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 600, poor: 1800 },
};

function getRating(
  metric: string,
  value: number
): 'good' | 'needs-improvement' | 'poor' {
  const threshold = thresholds[metric as keyof typeof thresholds];
  if (!threshold) return 'needs-improvement';

  if (value <= threshold.good) return 'good';
  if (value <= threshold.poor) return 'needs-improvement';
  return 'poor';
}

export function useWebVitals(callback?: (vital: WebVital) => void) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Usar web-vitals se disponível
    try {
      import('web-vitals').then(({ getCLS, getFCP, getFID, getLCP, getTTFB }) => {
        getCLS((metric) => {
          const vital: WebVital = {
            name: 'CLS',
            value: metric.value,
            id: metric.id,
            rating: getRating('CLS', metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        });

        getFCP((metric) => {
          const vital: WebVital = {
            name: 'FCP',
            value: metric.value,
            id: metric.id,
            rating: getRating('FCP', metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        });

        getFID((metric) => {
          const vital: WebVital = {
            name: 'FID',
            value: metric.value,
            id: metric.id,
            rating: getRating('FID', metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        });

        getLCP((metric) => {
          const vital: WebVital = {
            name: 'LCP',
            value: metric.value,
            id: metric.id,
            rating: getRating('LCP', metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        });

        getTTFB((metric) => {
          const vital: WebVital = {
            name: 'TTFB',
            value: metric.value,
            id: metric.id,
            rating: getRating('TTFB', metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        });
      });
    } catch (error) {
      console.warn('web-vitals não disponível');
    }
  }, [callback]);
}

export default useWebVitals;
