import { useEffect, useState } from 'react';

/**
 * Hook para detectar preferência do usuário por movimento reduzido
 * Útil para respeitar acessibilidade em animações
 *
 * @returns boolean - true se usuário prefere movimento reduzido
 *
 * @example
 * const prefersReducedMotion = useReducedMotion();
 *
 * useEffect(() => {
 *   if (prefersReducedMotion) {
 *     // Desabilitar animações complexas
 *   }
 * }, [prefersReducedMotion]);
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Detectar preferência inicial
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    // Ouvir mudanças de preferência
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    // Support para diferentes navegadores
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    // Cleanup
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return prefersReducedMotion;
}

export default useReducedMotion;
