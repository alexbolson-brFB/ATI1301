import { useEffect } from 'react';
import type { Metric } from 'web-vitals';

export interface WebVital {
  name: 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB';
  value: number;
  id: string;
  rating: 'good' | 'needs-improvement' | 'poor';
}

const thresholds = {
  LCP: { good: 2500, poor: 4000 },
  INP: { good: 200, poor: 500 },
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

    try {
      import('web-vitals').then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
        const report = (name: WebVital['name']) => (metric: Metric) => {
          const vital: WebVital = {
            name,
            value: metric.value,
            id: metric.id,
            rating: getRating(name, metric.value),
          };
          callback?.(vital);
          console.log('[Web Vital]', vital);
        };

        onCLS(report('CLS'));
        onFCP(report('FCP'));
        onINP(report('INP'));
        onLCP(report('LCP'));
        onTTFB(report('TTFB'));
      });
    } catch (error) {
      console.warn('web-vitals não disponível');
    }
  }, [callback]);
}

export default useWebVitals;
