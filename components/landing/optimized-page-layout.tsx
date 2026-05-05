'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { LazySection } from '@/components/ui/lazy-section';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';
import { useAccessibility } from '@/hooks/use-accessibility';

// Componentes críticos (carregam normalmente)
import { HeroSection } from './hero-section';
import { FeaturesSection } from './features-section';

// Componentes pesados (carregam dinamicamente)
const ResourceGrid = dynamic(
  () => import('./resource-grid'),
  {
    loading: () => <LoadingSkeleton type="grid" count={6} />,
    ssr: true,
  }
);

const InteractiveTimeline = dynamic(
  () => import('./interactive-timeline'),
  {
    loading: () => <LoadingSkeleton type="timeline" count={4} />,
    ssr: true,
  }
);

const PricingSection = dynamic(
  () => import('./pricing-section').then(m => m.PricingSection),
  {
    loading: () => <LoadingSkeleton type="card" count={3} />,
    ssr: true,
  }
);

const TrustIndicators = dynamic(
  () => import('./trust-indicators'),
  {
    loading: () => <LoadingSkeleton type="text" count={2} />,
    ssr: true,
  }
);

export function OptimizedPageLayout() {
  // Validar acessibilidade em desenvolvimento
  useAccessibility();

  return (
    <main>
      {/* Seção Crítica - Carrega normalmente */}
      <HeroSection />

      {/* Features - Carrega normalmente */}
      <FeaturesSection />

      {/* Resources - Lazy load com fallback */}
      <LazySection
        fallback={<LoadingSkeleton type="grid" count={6} />}
        rootMargin="200px"
      >
        <section aria-labelledby="resources-heading">
          <h2 id="resources-heading">Recursos</h2>
          <Suspense fallback={<LoadingSkeleton type="grid" count={6} />}>
            <ResourceGrid />
          </Suspense>
        </section>
      </LazySection>

      {/* Timeline - Lazy load com fallback */}
      <LazySection
        fallback={<LoadingSkeleton type="timeline" count={4} />}
        rootMargin="150px"
      >
        <section aria-labelledby="timeline-heading">
          <h2 id="timeline-heading">Roadmap</h2>
          <Suspense fallback={<LoadingSkeleton type="timeline" count={4} />}>
            <InteractiveTimeline />
          </Suspense>
        </section>
      </LazySection>

      {/* Trust Indicators - Lazy load com fallback */}
      <LazySection
        fallback={<LoadingSkeleton type="text" count={2} />}
        rootMargin="100px"
      >
        <section aria-labelledby="trust-heading">
          <h2 id="trust-heading">Confiança</h2>
          <Suspense fallback={<LoadingSkeleton type="text" count={2} />}>
            <TrustIndicators />
          </Suspense>
        </section>
      </LazySection>

      {/* Pricing - Lazy load com fallback */}
      <LazySection
        fallback={<LoadingSkeleton type="card" count={3} />}
        rootMargin="200px"
      >
        <section aria-labelledby="pricing-heading">
          <h2 id="pricing-heading">Preços</h2>
          <Suspense fallback={<LoadingSkeleton type="card" count={3} />}>
            <PricingSection />
          </Suspense>
        </section>
      </LazySection>
    </main>
  );
}

export default OptimizedPageLayout;
