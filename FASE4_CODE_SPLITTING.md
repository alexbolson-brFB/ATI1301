# Code Splitting Guide - Fase 4

## O Que É Code Splitting?

Dividir seu código em chunks menores que carregam sob demanda, não tudo no início.

### Impacto
```
Antes: 200KB main.js (carrega TUDO na página)
Depois: 50KB main.js + chunks dinâmicos
Ganho: -75% JavaScript inicial (+20 Lighthouse points)
```

---

## Técnica 1: Dynamic Imports (Next.js)

### Componentes Pesados Abaixo da Dobra

```tsx
// ❌ Antes - Carrega TUDO
import PricingSection from '@/components/pricing-section';
import ResourceGrid from '@/components/resource-grid';

export default function Page() {
  return (
    <>
      <HeroSection />
      <PricingSection />
      <ResourceGrid />
    </>
  );
}
```

```tsx
// ✅ Depois - Lazy load
'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

// Lazy load componentes pesados
const PricingSection = dynamic(
  () => import('@/components/pricing-section'),
  {
    loading: () => <LoadingSkeleton type="card" count={3} />,
    ssr: false, // Opcional: desabilitar SSR
  }
);

const ResourceGrid = dynamic(
  () => import('@/components/resource-grid'),
  {
    loading: () => <LoadingSkeleton type="grid" count={6} />,
  }
);

export default function Page() {
  return (
    <>
      <HeroSection />
      
      <Suspense fallback={<LoadingSkeleton type="card" />}>
        <PricingSection />
      </Suspense>

      <Suspense fallback={<LoadingSkeleton type="grid" />}>
        <ResourceGrid />
      </Suspense>
    </>
  );
}
```

---

## Técnica 2: Lazy Sections

```tsx
// Com LazySection + dynamic imports
import { LazySection } from '@/components/ui/lazy-section';
import dynamic from 'next/dynamic';

const TestimonialSection = dynamic(
  () => import('@/components/testimonial-section'),
  { loading: () => <LoadingSkeleton type="card" /> }
);

const CaseStudies = dynamic(
  () => import('@/components/case-studies'),
  { loading: () => <LoadingSkeleton type="grid" /> }
);

export default function Page() {
  return (
    <>
      <HeroSection />

      {/* Carrega quando visível */}
      <LazySection fallback={<LoadingSkeleton type="card" />}>
        <TestimonialSection />
      </LazySection>

      {/* Carrega quando 500px antes de ficar visível */}
      <LazySection 
        fallback={<LoadingSkeleton type="grid" />}
        rootMargin="500px"
      >
        <CaseStudies />
      </LazySection>
    </>
  );
}
```

---

## Técnica 3: Route-Based Splitting

```tsx
// app/
// ├── layout.tsx
// ├── page.tsx (landing - crítico)
// ├── about/
// │   └── page.tsx (separado)
// ├── pricing/
// │   └── page.tsx (separado)
// └── resources/
//     └── page.tsx (separado)

// Next.js automaticamente cria chunks por rota
// /: landing-page.js (~50KB)
// /about: about-page.js (~20KB)
// /pricing: pricing-page.js (~15KB)
```

---

## Técnica 4: Conditional Imports

```tsx
'use client';

import { useEffect, useState } from 'react';

export function InteractiveFeature() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Só carrega no client, não no SSR
  if (!isClient) {
    return <div>Carregando...</div>;
  }

  // Import pesado só aqui
  const Chart = dynamic(() => import('@/components/chart'), {
    ssr: false,
  });

  return <Chart />;
}
```

---

## Técnica 5: Module-Level Code Splitting

```tsx
// ❌ Ruim - Tudo importado de uma vez
import {
  Button,
  Card,
  Dialog,
  Form,
  Input,
  Modal,
  Tooltip,
  // ... 30 componentes
} from '@/components/ui';

// ✅ Bom - Importar conforme precisa
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
// Só o necessário
```

---

## Checklist de Code Splitting

### Identificar Componentes Pesados
- [ ] Componentes com 200+ linhas
- [ ] Componentes com múltiplas animações
- [ ] Componentes com D3/Chart libraries
- [ ] Componentes de forma complexa
- [ ] Componentes abaixo da dobra

### Aplicar Dynamic Import
```tsx
// Componentes identificados para lazy load:
- [ ] PricingSection
- [ ] ResourceGrid
- [ ] InteractiveTimeline
- [ ] TestimonialCarousel
- [ ] CaseStudiesSection
```

### Testar com Lighthouse
- [ ] Executar antes otimização
- [ ] Aplicar code splitting
- [ ] Executar depois
- [ ] Comparar resultados

---

## Exemplo Completo: Page Otimizada

```tsx
// app/page.tsx
'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { LazySection } from '@/components/ui/lazy-section';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';
import HeroSection from '@/components/landing/hero-section';

// Crítico - Carrega normal
// HeroSection é pequeno (~5KB)

// Abaixo da dobra - Lazy load
const FeaturesSection = dynamic(
  () => import('@/components/landing/features-section'),
  { loading: () => <LoadingSkeleton type="grid" count={3} /> }
);

const PricingSection = dynamic(
  () => import('@/components/landing/pricing-section'),
  { loading: () => <LoadingSkeleton type="card" count={3} /> }
);

const TestimonialSection = dynamic(
  () => import('@/components/landing/testimonial-section'),
  { loading: () => <LoadingSkeleton type="card" count={2} /> }
);

const CaseStudies = dynamic(
  () => import('@/components/landing/case-studies'),
  { loading: () => <LoadingSkeleton type="grid" count={4} /> }
);

const FAQSection = dynamic(
  () => import('@/components/landing/faq-section'),
  { loading: () => <LoadingSkeleton type="text" count={5} /> }
);

export default function HomePage() {
  return (
    <>
      {/* Crítico - Renderiza normal */}
      <HeroSection />

      {/* Abaixo da dobra - Lazy load + Lazy render */}
      <LazySection 
        fallback={<LoadingSkeleton type="grid" count={3} />}
        rootMargin="200px"
      >
        <Suspense fallback={<LoadingSkeleton type="grid" />}>
          <FeaturesSection />
        </Suspense>
      </LazySection>

      <LazySection 
        fallback={<LoadingSkeleton type="card" count={3} />}
        rootMargin="200px"
      >
        <Suspense fallback={<LoadingSkeleton type="card" />}>
          <PricingSection />
        </Suspense>
      </LazySection>

      <LazySection 
        fallback={<LoadingSkeleton type="card" count={2} />}
        rootMargin="200px"
      >
        <Suspense fallback={<LoadingSkeleton type="card" />}>
          <TestimonialSection />
        </Suspense>
      </LazySection>

      <LazySection 
        fallback={<LoadingSkeleton type="grid" count={4} />}
        rootMargin="200px"
      >
        <Suspense fallback={<LoadingSkeleton type="grid" />}>
          <CaseStudies />
        </Suspense>
      </LazySection>

      <LazySection 
        fallback={<LoadingSkeleton type="text" count={5} />}
        rootMargin="200px"
      >
        <Suspense fallback={<LoadingSkeleton type="text" />}>
          <FAQSection />
        </Suspense>
      </LazySection>
    </>
  );
}
```

---

## Bundle Analysis

### Verificar Tamanho Antes/Depois

```bash
# Instalar
npm install --save-dev @next/bundle-analyzer

# Usar
# Na próxima seção de análise
```

### next.config.js com Bundle Analyzer

```js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({
  reactCompiler: true,
})
```

### Executar

```bash
ANALYZE=true npm run build
# Abre análise visual no navegador
```

---

## Métricas Esperadas

### Antes Code Splitting
```
Main bundle: 180KB
Lighthouse JS: 85/100
TTI: 4.5s
```

### Depois Code Splitting
```
Main bundle: 45KB
Pricing chunk: 35KB
Grid chunk: 28KB
Timeline chunk: 22KB
Lighthouse JS: 95/100
TTI: 2.8s
Ganho: -75% main, +10 Lighthouse
```

---

## Troubleshooting

### "Erro: `dynamic` não funciona"
```tsx
// ✅ Correto
import dynamic from 'next/dynamic';

// ❌ Errado
import { dynamic } from '@/lib';
```

### "Componente não carrega"
```tsx
// ✅ Com fallback
const Component = dynamic(
  () => import('@/components/heavy'),
  { 
    loading: () => <div>Carregando...</div>,
    ssr: false // Se der erro de SSR
  }
);
```

### "Flickering de fallback"
```tsx
// Usar LazySection para detectar visibilidade
// Carrega antes de se tornar visível
<LazySection rootMargin="300px">
  <DynamicComponent />
</LazySection>
```

---

## Checklist Final

- [ ] Identificar 5-10 componentes pesados
- [ ] Aplicar `dynamic()` com fallback
- [ ] Testar com DevTools Network
- [ ] Executar Lighthouse
- [ ] Comparar main.js antes/depois
- [ ] Documentar componentes lazy
- [ ] Deploy com confiança

---

## Próximas Seções (Fase 4)

1. ✅ Web Vitals Monitoring (já feito)
2. ✅ Acessibilidade (já feito)
3. ✅ Image Optimization (guia criado)
4. ✅ Code Splitting (este guia)
5. ⏳ Lighthouse Audit
6. ⏳ Performance Budget
7. ⏳ CSS Optimization
8. ⏳ Font Loading
9. ⏳ Caching Strategy
10. ⏳ Deployment Checklist

---

**Status:** Fase 4 - Code Splitting (Seção 3/10)  
**Tempo Investido:** 0h (pronto para começar)  
**Tempo Estimado:** 1-2 horas  
**Ganho Esperado:** +15-20 Lighthouse points
