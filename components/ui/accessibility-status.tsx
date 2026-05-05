'use client';

import { useEffect, useState } from 'react';
import { useAccessibility, type A11yWarning } from '@/hooks/use-accessibility';
import { colors, spacing } from '@/lib/design-tokens';

interface AccessibilityStatusProps {
  className?: string;
  showInProduction?: boolean;
}

export function AccessibilityStatus({
  className = '',
  showInProduction = false,
}: AccessibilityStatusProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [warnings, setWarnings] = useState<A11yWarning[]>([]);

  const a11yWarnings = useAccessibility();

  useEffect(() => {
    // Não mostrar em produção por padrão
    if (process.env.NODE_ENV === 'production' && !showInProduction) {
      return;
    }

    setWarnings(a11yWarnings);
    setIsVisible(a11yWarnings.length > 0);
  }, [a11yWarnings, showInProduction]);

  if (!isVisible) {
    return null;
  }

  const errorCount = warnings.filter((w) => w.severity === 'error').length;
  const warningCount = warnings.filter((w) => w.severity === 'warning').length;

  return (
    <div
      className={`fixed top-4 right-4 z-50 ${className}`}
      style={{
        backgroundColor: colors.primary[900],
        border: `2px solid ${colors.accent[500]}`,
        borderRadius: '8px',
        padding: spacing[4],
        maxWidth: '400px',
        fontSize: '13px',
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: spacing[3],
        }}
      >
        <div style={{ fontWeight: 'bold', color: colors.accent[500] }}>
          Acessibilidade (AAA)
        </div>
        <button
          onClick={() => setIsVisible(false)}
          style={{
            background: 'none',
            border: 'none',
            color: colors.neutral.white,
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          ×
        </button>
      </div>

      <div style={{ marginBottom: spacing[2], color: colors.neutral.white }}>
        <div style={{ color: '#ef4444', marginBottom: spacing[1] }}>
          🔴 Erros: {errorCount}
        </div>
        <div style={{ color: '#f59e0b' }}>
          🟡 Avisos: {warningCount}
        </div>
      </div>

      <div
        style={{
          maxHeight: '300px',
          overflowY: 'auto',
          fontSize: '12px',
          borderTop: `1px solid ${colors.neutral.gray[700]}`,
          paddingTop: spacing[2],
        }}
      >
        {warnings.map((warning, idx) => (
          <div
            key={idx}
            style={{
              marginBottom: spacing[2],
              padding: spacing[2],
              backgroundColor: colors.primary[800],
              borderLeft: `3px solid ${
                warning.severity === 'error' ? '#ef4444' : '#f59e0b'
              }`,
              color: colors.neutral.white,
            }}
          >
            <div style={{ fontWeight: 'bold', marginBottom: spacing[1] }}>
              {warning.type.toUpperCase()}
            </div>
            <div>{warning.message}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: spacing[3],
          paddingTop: spacing[2],
          borderTop: `1px solid ${colors.neutral.gray[700]}`,
          fontSize: '11px',
          color: colors.neutral.gray[400],
        }}
      >
        Consulte: GUIA_ACESSIBILIDADE_WCAG_AAA.md
      </div>
    </div>
  );
}

export default AccessibilityStatus;
