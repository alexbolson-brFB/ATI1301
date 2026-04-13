import { useEffect, useRef } from 'react';

export interface A11yWarning {
  type: 'missing-aria' | 'missing-alt' | 'missing-label' | 'low-contrast' | 'no-heading';
  element: HTMLElement;
  message: string;
  severity: 'error' | 'warning';
}

export function useAccessibility() {
  const warningsRef = useRef<A11yWarning[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || process.env.NODE_ENV === 'production') {
      return;
    }

    const warnings: A11yWarning[] = [];

    // Verificar botões sem aria-label
    document.querySelectorAll('button').forEach((button) => {
      const hasText = button.textContent?.trim().length ?? 0 > 0;
      const hasAriaLabel = button.getAttribute('aria-label');
      const hasTitle = button.getAttribute('title');

      if (!hasText && !hasAriaLabel && !hasTitle) {
        warnings.push({
          type: 'missing-aria',
          element: button,
          message: 'Button sem texto ou aria-label',
          severity: 'error',
        });
      }
    });

    // Verificar imagens sem alt
    document.querySelectorAll('img').forEach((img) => {
      const alt = img.getAttribute('alt');
      const isDecorative = img.getAttribute('aria-hidden') === 'true';

      if (!alt && !isDecorative) {
        warnings.push({
          type: 'missing-alt',
          element: img,
          message: 'Imagem sem atributo alt',
          severity: 'error',
        });
      }
    });

    // Verificar links sem texto
    document.querySelectorAll('a').forEach((link) => {
      const hasText = link.textContent?.trim().length ?? 0 > 0;
      const hasAriaLabel = link.getAttribute('aria-label');
      const hasTitle = link.getAttribute('title');

      if (!hasText && !hasAriaLabel && !hasTitle) {
        warnings.push({
          type: 'missing-aria',
          element: link,
          message: 'Link sem texto ou aria-label',
          severity: 'error',
        });
      }
    });

    // Verificar formulários sem labels
    document.querySelectorAll('input, textarea, select').forEach((input) => {
      const hasLabel = !!document.querySelector(`label[for="${input.id}"]`);
      const hasAriaLabel = input.getAttribute('aria-label');
      const hasPlaceholder = input.getAttribute('placeholder');

      if (!hasLabel && !hasAriaLabel && !hasPlaceholder) {
        warnings.push({
          type: 'missing-label',
          element: input as HTMLElement,
          message: 'Input sem label associada',
          severity: 'warning',
        });
      }
    });

    // Verificar se há headings na página
    const hasHeadings = document.querySelectorAll('h1, h2, h3, h4, h5, h6').length > 0;
    if (!hasHeadings) {
      warnings.push({
        type: 'no-heading',
        element: document.body,
        message: 'Página sem headings estruturados',
        severity: 'error',
      });
    }

    warningsRef.current = warnings;

    // Log warnings em desenvolvimento
    if (warnings.length > 0) {
      console.group('[A11y Warnings]');
      warnings.forEach((warning) => {
        console.warn(`[${warning.severity.toUpperCase()}] ${warning.message}`, warning.element);
      });
      console.groupEnd();
    }
  }, []);

  return warningsRef.current;
}

// Helper para validar contraste de cores
export function validateColorContrast(foreground: string, background: string): boolean {
  const getLuminance = (color: string): number => {
    // Simplificado - em produção usar biblioteca como polished
    const r = parseInt(color.substring(1, 3), 16) / 255;
    const g = parseInt(color.substring(3, 5), 16) / 255;
    const b = parseInt(color.substring(5, 7), 16) / 255;

    const [rs, gs, bs] = [r, g, b].map((c) =>
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    );

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const lum1 = getLuminance(foreground);
  const lum2 = getLuminance(background);

  const contrast = (Math.max(lum1, lum2) + 0.05) / (Math.min(lum1, lum2) + 0.05);

  // WCAG AAA requires 7:1 for normal text
  return contrast >= 7;
}

export default useAccessibility;
