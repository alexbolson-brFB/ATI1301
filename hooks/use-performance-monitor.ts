import { useEffect, useRef, useCallback } from 'react';

export interface PerformanceMetric {
  renderTime: number; // ms
  componentName: string;
  timestamp: number;
  warning?: string;
}

/**
 * Hook para monitorar performance de componentes
 * Registra tempo de render e alerta se > 16ms (60fps)
 *
 * @param componentName - Nome do componente para logs
 * @param warningThreshold - Threshold em ms (padrão: 16ms para 60fps)
 *
 * @example
 * function MyComponent() {
 *   usePerformanceMonitor('MyComponent', 16);
 *   return <div>Content</div>;
 * }
 */
export function usePerformanceMonitor(
  componentName: string,
  warningThreshold: number = 16
) {
  const startTimeRef = useRef<number>(Date.now());
  const metricsRef = useRef<PerformanceMetric[]>([]);

  // Registrar render
  useEffect(() => {
    const renderTime = Date.now() - startTimeRef.current;

    const metric: PerformanceMetric = {
      renderTime,
      componentName,
      timestamp: Date.now(),
      warning: renderTime > warningThreshold ? 'Slow render detected' : undefined,
    };

    metricsRef.current.push(metric);

    if (process.env.NODE_ENV === 'development') {
      if (metric.warning) {
        console.warn(
          `[Performance] ${componentName}: ${renderTime}ms (threshold: ${warningThreshold}ms)`
        );
      } else {
        console.log(`[Performance] ${componentName}: ${renderTime}ms ✓`);
      }
    }

    startTimeRef.current = Date.now();
  });

  // Getter para métricas
  const getMetrics = useCallback(() => metricsRef.current, []);

  // Limpar métricas
  const clearMetrics = useCallback(() => {
    metricsRef.current = [];
  }, []);

  return {
    metrics: metricsRef.current,
    getMetrics,
    clearMetrics,
  };
}

export default usePerformanceMonitor;
