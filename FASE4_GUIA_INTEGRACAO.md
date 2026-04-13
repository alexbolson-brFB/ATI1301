# Guia de Integração Completa - Fase 4

## Componentes & Hooks Disponíveis

### Componentes UI (4 novos)

#### 1. LazySection
```tsx
import { LazySection } from '@/components/ui/lazy-section';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

<LazySection
  fallback={<LoadingSkeleton type="grid" count={6} />}
  rootMargin="200px"
  threshold={0.01}
>
  <ExpensiveComponent />
</LazySection>
```

**Props:**
- `children` - Conteúdo para renderizar quando visível
- `fallback` - Elemento placeholder enquanto carrega
- `rootMargin` - Quanto pixels antes de começar a carregar
- `threshold` - Percentual de visibilidade (0-1)

**Use para:** Componentes pesados abaixo da dobra

---

#### 2. LoadingSkeleton
```tsx
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

// Grid de cards
<LoadingSkeleton type="grid" count={6} />

// Timeline
<LoadingSkeleton type="timeline" count={4} />

// Cards individuais
<LoadingSkeleton type="card" count={3} />

// Texto
<LoadingSkeleton type="text" count={5} />
```

**Props:**
- `type` - 'card' | 'grid' | 'timeline' | 'text'
- `count` - Quantos placeholders renderizar

**Use para:** Fallbacks em loading states

---

#### 3. WebVitalsDisplay
```tsx
import { WebVitalsDisplay } from '@/components/ui/web-vitals-display';

// Em layout.tsx ou página
<WebVitalsDisplay 
  showRating={true}
  className="custom-class"
/>
```

**Props:**
- `showRating` - Mostrar rating (good/needs-improvement/poor)
- `className` - Classes CSS customizadas

**Localização:** Fixed bottom-right (z-50)  
**Visível em:** Development + staging

---

#### 4. AccessibilityStatus
```tsx
import { AccessibilityStatus } from '@/components/ui/accessibility-status';

// Em layout.tsx
<AccessibilityStatus 
  showInProduction={false}
/>
```

**Props:**
- `showInProduction` - Mostrar em produção (default: false)
- `className` - Classes CSS customizadas

**Localização:** Fixed top-right (z-50)  
**Mostra:** ARIA errors, missing alt, focus issues  
**Visível em:** Development (automático)

---

### Hooks (5 novos)

#### 1. useWebVitals
```tsx
import { useWebVitals, type WebVital } from '@/hooks/use-web-vitals';

function MyComponent() {
  useWebVitals((vital: WebVital) => {
    console.log(`${vital.name}: ${vital.value}ms (${vital.rating})`);
    
    // Rating: 'good' | 'needs-improvement' | 'poor'
    if (vital.rating === 'poor') {
      // Enviar para analytics
    }
  });

  return <div>Component</div>;
}
```

**Métricas monitoradas:**
- LCP (Largest Contentful Paint) - Target: < 2.5s
- FID (First Input Delay) - Target: < 100ms
- CLS (Cumulative Layout Shift) - Target: < 0.1
- FCP (First Contentful Paint) - Target: < 1.8s
- TTFB (Time to First Byte) - Target: < 600ms

---

#### 2. useAccessibility
```tsx
import { useAccessibility } from '@/hooks/use-accessibility';

function MyComponent() {
  // Valida e loga issues em console
  useAccessibility();

  return <div>Component</div>;
}
```

**Detecta:**
- Buttons sem aria-label
- Images sem alt
- Links sem texto
- Inputs sem labels
- Falta de headings

**Output:** Console warnings (dev only)

---

#### 3. useReducedMotion
```tsx
import { useReducedMotion } from '@/hooks/use-reduced-motion';

function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      style={{
        transition: prefersReducedMotion 
          ? 'none' 
          : 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      Content
    </div>
  );
}
```

**Respeta:** Preferência do SO (`prefers-reduced-motion: reduce`)

---

#### 4. usePerformanceMonitor
```tsx
import { usePerformanceMonitor } from '@/hooks/use-performance-monitor';

function HeavyComponent() {
  const { metrics, getMetrics, clearMetrics } = usePerformanceMonitor(
    'HeavyComponent',
    16 // warning threshold ms
  );

  return (
    <div>
      Render time: {metrics[metrics.length - 1]?.renderTime}ms
    </div>
  );
}
```

**Retorna:**
- `metrics` - Array de métricas
- `getMetrics()` - Função para acessar
- `clearMetrics()` - Limpar histórico

---

#### 5. useValidLink (já existente)
```tsx
import { useValidLink } from '@/hooks/use-valid-link';

function MyComponent() {
  const validatedUrl = useValidLink('WHITEPAPER_TECHNICAL');

  return (
    <a href={validatedUrl}>
      Download Whitepaper
    </a>
  );
}
```

---

## Padrões de Integração

### Padrão 1: Page com Lazy Loading

```tsx
'use client';

import dynamic from 'next/dynamic';
import { LazySection } from '@/components/ui/lazy-section';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

const ResourceGrid = dynamic(
  () => import('@/components/landing/resource-grid'),
  { loading: () => <LoadingSkeleton type="grid" count={6} /> }
);

const PricingSection = dynamic(
  () => import('@/components/landing/pricing-section'),
  { loading: () => <LoadingSkeleton type="card" count={3} /> }
);

export default function Page() {
  return (
    <>
      {/* Crítico - carrega normalmente */}
      <HeroSection />

      {/* Abaixo da dobra - lazy load */}
      <LazySection fallback={<LoadingSkeleton type="grid" count={6} />}>
        <ResourceGrid />
      </LazySection>

      <LazySection fallback={<LoadingSkeleton type="card" count={3} />}>
        <PricingSection />
      </LazySection>
    </>
  );
}
```

---

### Padrão 2: Layout com Monitoring

```tsx
'use client';

import { useWebVitals } from '@/hooks/use-web-vitals';
import { WebVitalsDisplay } from '@/components/ui/web-vitals-display';
import { AccessibilityStatus } from '@/components/ui/accessibility-status';

export default function RootLayout({ children }) {
  // Monitorar Web Vitals
  useWebVitals((vital) => {
    if (vital.rating === 'poor') {
      console.warn(`[Alert] ${vital.name} is poor: ${vital.value}ms`);
    }
  });

  return (
    <html>
      <body>
        {children}
        
        {/* Debug displays */}
        <WebVitalsDisplay />
        <AccessibilityStatus />
      </body>
    </html>
  );
}
```

---

### Padrão 3: Componente Acessível

```tsx
function ResourceCard({ resource }) {
  const prefersReducedMotion = useReducedMotion();
  const { metrics } = usePerformanceMonitor('ResourceCard');

  return (
    <article
      role="region"
      aria-label={`Recurso: ${resource.title}`}
      style={{
        transition: prefersReducedMotion 
          ? 'none' 
          : 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      <img
        src={resource.image}
        alt={`Imagem de capa para: ${resource.title}`}
      />
      
      <h3 id={`title-${resource.id}`}>{resource.title}</h3>
      
      <p aria-describedby={`title-${resource.id}`}>
        {resource.description}
      </p>
      
      <a
        href={resource.url}
        aria-label={`Ler ${resource.title}`}
      >
        Leia mais
      </a>
    </article>
  );
}
```

---

## Checklist de Implementação

### Setup (30 min)
- [ ] Ler este guia (15 min)
- [ ] Explorar componentes (10 min)
- [ ] Testar imports (5 min)

### Integração em Page (1-2 h)
- [ ] Adicionar LazySection em componentes pesados
- [ ] Adicionar LoadingSkeleton como fallback
- [ ] Testar carregamento com DevTools

### Layout Monitoring (30 min)
- [ ] Adicionar useWebVitals em layout.tsx
- [ ] Adicionar WebVitalsDisplay para dev
- [ ] Testar em localhost

### Acessibilidade (2-3 h)
- [ ] Rodar AccessibilityStatus
- [ ] Fixar erros detectados
- [ ] Adicionar ARIA labels
- [ ] Testar com axe DevTools

### Otimizações (1-2 h)
- [ ] Implementar next/image
- [ ] Code splitting (dynamic imports)
- [ ] Lazy load sections
- [ ] Performance budget

---

## Métricas Alvo

### Web Vitals
```
LCP: < 2.5s (verde)    | Atual: ?
FID: < 100ms           | Atual: ?
CLS: < 0.1             | Atual: ?
FCP: < 1.8s            | Atual: ?
TTFB: < 600ms          | Atual: ?
```

### Lighthouse
```
Performance:   90+ (target)
Accessibility: 95+ (WCAG AAA)
Best Practices: 90+
SEO: 90+
```

### Bundle Size
```
Main: < 200KB
Pages: < 50KB cada
Imagens: < 100KB cada
```

---

## Troubleshooting

### LazySection não carrega
```
// Solução: Aumentar rootMargin
<LazySection rootMargin="500px">
  {/* Começa a carregar 500px antes */}
</LazySection>
```

### AccessibilityStatus muito verboso
```
// Solução: Desabilitar em produção
<AccessibilityStatus showInProduction={false} />
```

### useReducedMotion sempre false
```
// Verificar SO settings:
// Windows: Settings → Ease of Access → Display
// macOS: System Preferences → Accessibility → Display
// Linux: gsettings set org.gnome.desktop.a11y.preferences gtk-enable-animations false
```

### Performance não melhora
```
// Verificar:
1. Images otimizadas? (use next/image)
2. Code splitting? (use dynamic imports)
3. Lazy loading? (use LazySection)
4. Cache headers? (configurar no deployment)
5. Bundle size? (analisar com webpack-bundle-analyzer)
```

---

## Próximos Passos

1. **Hoje:** Setup componentes (30 min)
2. **Amanhã:** Integrar em 2-3 páginas (2 h)
3. **Esta semana:** Completar acessibilidade (3 h)
4. **Próxima semana:** Otimizações finais (2-3 h)

---

## Recursos

- Web Vitals: sdk.vercel.ai/ai-sdk-web-vitals
- WCAG AAA: w3.org/WAI/WCAG21/quickref
- Next.js: nextjs.org/docs
- axe DevTools: deque.com/axe/devtools

---

**Criado:** April 13, 2026  
**Última atualização:** Fase 4 Integração  
**Status:** Pronto para implementação
