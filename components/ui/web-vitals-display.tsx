'use client';

import { useEffect, useState } from 'react';
import { useWebVitals, type WebVital } from '@/hooks/use-web-vitals';
import { colors, spacing } from '@/lib/design-tokens';

interface WebVitalsDisplayProps {
  className?: string;
  showRating?: boolean;
}

export function WebVitalsDisplay({
  className = '',
  showRating = true,
}: WebVitalsDisplayProps) {
  const [vitals, setVitals] = useState<WebVital[]>([]);

  useWebVitals((vital) => {
    setVitals((prev) => {
      const updated = prev.filter((v) => v.name !== vital.name);
      return [...updated, vital];
    });
  });

  const getRatingColor = (rating: 'good' | 'needs-improvement' | 'poor') => {
    switch (rating) {
      case 'good':
        return '#22c55e'; // green
      case 'needs-improvement':
        return '#f59e0b'; // amber
      case 'poor':
        return '#ef4444'; // red
    }
  };

  const getRatingLabel = (rating: 'good' | 'needs-improvement' | 'poor') => {
    switch (rating) {
      case 'good':
        return 'Bom';
      case 'needs-improvement':
        return 'Melhorar';
      case 'poor':
        return 'Ruim';
    }
  };

  if (vitals.length === 0) {
    return null;
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 ${className}`}
      style={{
        backgroundColor: colors.primary[900],
        border: `1px solid ${colors.neutral.grey[700]}`,
        borderRadius: '8px',
        padding: spacing[3],
        fontSize: '12px',
        fontFamily: 'monospace',
      }}
    >
      <div style={{ marginBottom: spacing[2], fontWeight: 'bold', color: colors.accent[500] }}>
        Web Vitals
      </div>
      {vitals.map((vital) => (
        <div
          key={vital.name}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: spacing[3],
            marginBottom: spacing[1],
            color: colors.neutral.white,
          }}
        >
          <span>{vital.name}:</span>
          <span>
            {vital.value.toFixed(0)}ms
            {showRating && (
              <span
                style={{
                  marginLeft: spacing[2],
                  color: getRatingColor(vital.rating),
                  fontWeight: 'bold',
                }}
              >
                {getRatingLabel(vital.rating)}
              </span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

export default WebVitalsDisplay;
