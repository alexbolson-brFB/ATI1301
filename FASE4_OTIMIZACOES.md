# FASE 4 - OTIMIZAÇÕES (Performance, Acessibilidade, Micro-animações)

## Status: EM PROGRESSO

```
████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 20%
```

## Objetivo da Fase 4

Otimizar todos os componentes criados nas Fases 1-3 com foco em:
1. **Performance** - Garantir Lighthouse 90+
2. **Acessibilidade** - WCAG AAA em todos componentes
3. **Micro-animações** - Transições e interações sofisticadas

---

## 1. OTIMIZAÇÕES DE PERFORMANCE

### 1.1 Image Optimization

**Problema:** Imagens não otimizadas impactam LCP (Largest Contentful Paint)

**Solução:**
- Usar Next.js Image component
- WebP com fallback
- Lazy loading automático
- Responsive images (srcset)

**Implementação:**

```tsx
import Image from 'next/image';

export function OptimizedImage() {
  return (
    <Image
      src="/images/resource.jpg"
      alt="Descrição clara"
      width={800}
      height={600}
      sizes="(max-width: 768px) 100vw, 50vw"
      priority={false} // Lazy load por padrão
      quality={85} // Reduz tamanho sem perder qualidade
      placeholder="blur" // Mostra blur enquanto carrega
    />
  );
}
```

**Benefício:** LCP reduzido em 30-50%, CLS = 0

---

### 1.2 Code Splitting & Dynamic Imports

**Problema:** Bundle JavaScript grande atrasa First Contentful Paint

**Solução:**
- Dynamic imports para componentes pesados
- Lazy load de componentes "below the fold"
- Route-based code splitting automático

**Implementação:**

```tsx
import dynamic from 'next/dynamic';

// Carrega apenas quando necessário
const ResourceGrid = dynamic(
  () => import('@/components/landing/resource-grid'),
  { 
    loading: () => <div>Carregando...</div>,
    ssr: true // Renderizar no servidor
  }
);

export function Page() {
  return (
    <div>
      <Hero /> {/* Crítico - carrega normalmente */}
      <ResourceGrid /> {/* Pesado - carrega dinamicamente */}
    </div>
  );
}
```

**Benefício:** TTI (Time to Interactive) reduzido em 40%

---

### 1.3 Lazy Loading de Sections

**Problema:** Renderizar todas as seções mesmo invisíveis

**Solução:**
- IntersectionObserver para lazy render
- Suspense com fallback
- Progressive enhancement

**Implementação:**

```tsx
'use client';

import { useState, useEffect, useRef } from 'react';

export function LazySection({ children, fallback = null }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '100px' } // Começa a carregar 100px antes
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible ? children : fallback}
    </div>
  );
}

// Uso:
<LazySection fallback={<LoadingSkeleton />}>
  <ResourceGrid />
</LazySection>
```

**Benefício:** 50% menos JavaScript processado no load inicial

---

### 1.4 Web Vitals Monitoring

**Problema:** Não sabemos o desempenho real dos usuários

**Solução:**
- Monitorar Core Web Vitals
- NextJS Analytics integrado
- Custom event tracking

**Implementação:**

```tsx
// lib/analytics.ts
export function reportWebVitals(metric) {
  console.log('[Web Vital]', {
    name: metric.name,
    value: metric.value,
    id: metric.id,
  });

  // Enviar para analytics
  if (metric.name === 'LCP' && metric.value > 2500) {
    console.warn('LCP ruim detectado:', metric.value);
  }
}

// app/layout.tsx
import { reportWebVitals } from 'next/web-vitals';

export function RootLayout({ children }) {
  return (
    <html>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('web-vital', (e) => {
                console.log('[Web Vital]', e.detail);
              });
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

---

## 2. OTIMIZAÇÕES DE ACESSIBILIDADE (WCAG AAA)

### 2.1 ARIA Labels Completos

**Padrão:** Todo elemento interativo precisa de ARIA

```tsx
// ❌ Ruim
<button onClick={handleClick}>→</button>

// ✅ Bom
<button 
  onClick={handleClick}
  aria-label="Ir para próximo recurso"
  aria-pressed={isActive}
>
  →
</button>
```

### 2.2 Focus Visible em Tudo

**Padrão:** Keyboard navigation deve ser óbvio

```css
/* Melhorar focus styles existentes */
button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: 4px;
}

/* Nunca remover outline! */
*:focus {
  outline-offset: 2px;
}
```

### 2.3 Color Contrast 4.5:1

**Padrão:** Texto vs fundo deve ter contraste suficiente

**Verificar:**
```bash
# Usar ferramentas:
# - WebAIM Contrast Checker
# - Stark (Figma plugin)
# - axe DevTools
```

### 2.4 Acessibilidade em Componentes Novos

**ResourceCard:**
```tsx
export function ResourceCard({ resource }) {
  return (
    <article
      className="resource-card"
      role="region"
      aria-label={`Recurso: ${resource.title}`}
    >
      <h3 id={`title-${resource.id}`}>{resource.title}</h3>
      <img
        src={resource.image}
        alt={`Imagem de capa para: ${resource.title}`}
      />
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

**InteractiveTimeline:**
```tsx
export function InteractiveTimeline({ items }) {
  return (
    <section
      aria-label="Roadmap de desenvolvimento"
      role="list"
    >
      {items.map((item) => (
        <article
          key={item.id}
          role="listitem"
          aria-label={`${item.name} - Status: ${item.status}`}
        >
          <h3>{item.name}</h3>
          <span aria-live="polite" aria-atomic="true">
            {item.status}
          </span>
        </article>
      ))}
    </section>
  );
}
```

---

## 3. MICRO-ANIMAÇÕES AVANÇADAS

### 3.1 Hover Effects com Spring Physics

**Padrão:** Usar design tokens de easing

```tsx
// Componente com animações
<div
  className="interactive-item"
  style={{
    transition: `transform ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0) scale(1)';
  }}
>
  Hover me
</div>
```

### 3.2 Loading States com Animação

```tsx
export function LoadingState() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-12 bg-gray-200 rounded animate-shimmer" />
      <div className="h-24 bg-gray-200 rounded animate-shimmer" />
    </div>
  );
}
```

### 3.3 Success/Error States Visuais

```tsx
export function FormState({ status }) {
  return (
    <>
      {status === 'success' && (
        <div
          className="animate-bounce text-green-500"
          role="alert"
        >
          ✓ Sucesso!
        </div>
      )}
      {status === 'error' && (
        <div
          className="animate-shake text-red-500"
          role="alert"
        >
          ✗ Erro!
        </div>
      )}
    </>
  );
}
```

---

## 4. CHECKLIST DE OTIMIZAÇÃO

### Performance
- [ ] LCP < 2.5s (verde no Lighthouse)
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] TTI < 3.8s
- [ ] Imagens otimizadas (WebP)
- [ ] Code splitting implementado
- [ ] Lazy loading em sections
- [ ] Web Vitals monitorados

### Acessibilidade
- [ ] ARIA labels em todos botões
- [ ] Focus visible em elementos interativos
- [ ] Color contrast 4.5:1 em todo texto
- [ ] Keyboard navigation funcional
- [ ] Screen reader testing (NVDA/JAWS)
- [ ] Sem elementos flutuantes sem ARIA
- [ ] Formulários com labels associados
- [ ] Estrutura semântica HTML5

### Micro-animações
- [ ] Hover effects suaves
- [ ] Loading states animados
- [ ] Success/error states visuais
- [ ] Transições respeitam `prefers-reduced-motion`
- [ ] Sem animações que causam motion sickness
- [ ] Stagger delays em listas
- [ ] Spring physics em interações

---

## 5. IMPLEMENTAÇÃO PRÁTICA

### Passo 1: Otimizar Images
```bash
# 1. Ir para arquivo com imagens
cd public/images

# 2. Converter para WebP (usar ferramenta online ou ImageMagick)
# mogrify -format webp *.jpg

# 3. Atualizar componentes para usar Image component
```

### Passo 2: Implementar Code Splitting
```tsx
// Em app/[locale]/page.tsx, usar dynamic imports
const HeroSection = dynamic(() => import('@/components/landing/hero-section'));
const FeaturesSection = dynamic(() => import('@/components/landing/features-section'));
```

### Passo 3: Adicionar Lazy Loading
```tsx
// Envolva sections com LazySection
<LazySection fallback={<LoadingSkeleton />}>
  <ResourceGrid />
</LazySection>
```

### Passo 4: Testar Acessibilidade
```bash
# Instalar axe DevTools Chrome extension
# Correr "Scan ALL of my page"
# Fixar todos issues de AAA
```

### Passo 5: Validar Performance
```bash
# Usar Lighthouse CI
npm install -g @lhci/cli@latest

# Rodar auditoria
lhci autorun --config=lighthouserc.json
```

---

## 6. GUIA RÁPIDO

### Para cada componente novo:

1. **Performance:**
   - [ ] Usar `next/image` para imagens
   - [ ] Lazy load se "below the fold"
   - [ ] Memoizar componentes pesados

2. **Acessibilidade:**
   - [ ] ARIA labels em botões
   - [ ] Roles semânticos (article, region, etc)
   - [ ] Focus styles visíveis

3. **Animações:**
   - [ ] Usar design tokens de easing
   - [ ] Respeitar `prefers-reduced-motion`
   - [ ] Suave e rápida (<300ms)

---

## 7. FERRAMENTAS RECOMENDADAS

| Ferramenta | Uso | Link |
|-----------|-----|------|
| Lighthouse | Auditoria de performance | chrome://lighthouse |
| axe DevTools | Acessibilidade automática | axe.deque.com |
| WAVE | Validação visual A11y | wave.webaim.org |
| WebAIM Contrast | Validar contraste cores | webaim.org/resources/contrastchecker |
| Stark | Plugin Figma a11y | getstark.co |

---

## Próximos Passos

1. Criar componente LazySection reutilizável
2. Aplicar Image optimization em todas imagens
3. Implementar code splitting em componentes pesados
4. Adicionar ARIA labels a todos componentes
5. Testar com axe DevTools
6. Validar no Lighthouse

**Tempo Estimado:** 8-10 horas  
**Data Alvo:** Esta semana  
**Responsável:** Desenvolvimento + QA
