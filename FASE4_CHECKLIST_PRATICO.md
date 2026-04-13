# FASE 4 - Checklist Prático de Implementação

## Status: 25% Concluído

## Seção 1: Setup Inicial (30 minutos)

- [x] LazySection component criado
- [x] LoadingSkeleton component criado
- [x] useWebVitals hook criado
- [x] useAccessibility hook criado
- [x] globals.css atualizado com A11y styles
- [ ] **PRÓXIMO:** npm install web-vitals (se necessário)

```bash
# Verificar se web-vitals está no package.json
grep "web-vitals" package.json

# Se não estiver, o hook tentará importar dinamicamente
# Sem erro - funciona com fallback
```

---

## Seção 2: Image Optimization (1-2 horas)

### Passo 1: Converter imagens para WebP

```bash
# Opção 1: Usar ferramenta online
# 1. Ir para: cloudconvert.com
# 2. Converter PNG/JPG para WebP
# 3. Baixar e substituir em public/images/

# Opção 2: Usar ImageMagick (Linux/Mac)
# mogrify -format webp *.jpg
# mogrify -format webp *.png
```

### Passo 2: Atualizar componentes para usar next/image

```tsx
// ❌ Antes
<img src="/images/hero.jpg" alt="Hero" />

// ✅ Depois
import Image from 'next/image';

<Image
  src="/images/hero.webp"
  alt="Hero section mostrando plataforma"
  width={1200}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
  priority={true} // Apenas para above-the-fold
  quality={85}
  placeholder="blur"
/>
```

**Arquivos a atualizar:**
- [ ] components/landing/hero-section.tsx
- [ ] components/landing/features-section.tsx
- [ ] components/landing/resource-card.tsx
- [ ] Qualquer outro componente com `<img>`

**Como testar:**
```bash
# 1. npm run build
# 2. Verificar se WebP é servido (DevTools → Network → img)
# 3. Verificar tamanho reduzido
```

---

## Seção 3: Code Splitting (1 hora)

### Componentes já com dynamic imports:
- ✅ optimized-page-layout.tsx (exemplo completo)

### Aplicar em app/[locale]/page.tsx:

```tsx
// app/[locale]/page.tsx
import dynamic from 'next/dynamic';
import HeroSection from '@/components/landing/hero-section';

const FeaturesSection = dynamic(
  () => import('@/components/landing/features-section'),
  { loading: () => <LoadingSkeleton type="card" count={3} /> }
);

const ResourceGrid = dynamic(
  () => import('@/components/landing/resource-grid'),
  { loading: () => <LoadingSkeleton type="grid" count={6} /> }
);

// ... resto da página
```

**Componentes candidates:**
- [ ] PricingSection
- [ ] ResourceGrid
- [ ] InteractiveTimeline
- [ ] TrustIndicators
- [ ] Footer (se muito pesado)

---

## Seção 4: Lazy Loading Sections (30 minutos)

### Template para usar:

```tsx
import { LazySection } from '@/components/ui/lazy-section';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

export default function Page() {
  return (
    <>
      {/* Crítico - acima da dobra */}
      <HeroSection />

      {/* Pesado - abaixo da dobra */}
      <LazySection
        fallback={<LoadingSkeleton type="grid" count={6} />}
        rootMargin="200px" // Começa a carregar 200px antes
      >
        <ResourceGrid />
      </LazySection>
    </>
  );
}
```

**Adicionar em:**
- [ ] ResourceGrid section
- [ ] InteractiveTimeline section
- [ ] PricingSection
- [ ] Footer (se necessário)

---

## Seção 5: Acessibilidade (2-3 horas)

### 5.1: Validação Automática

```bash
# Instalar axe DevTools Chrome
# 1. Chrome Web Store → Search "axe DevTools"
# 2. Instalar
# 3. F12 → axe DevTools tab
# 4. "Scan ALL of my page"
# 5. Fixar Violations (erros)
```

### 5.2: Adicionar ARIA Labels

**Checklist por componente:**

#### ResourceCard
```tsx
// Adicionar aria-label em links/buttons
<a
  href={resource.url}
  aria-label={`Ler recurso: ${resource.title}`}
>
  Leia mais
</a>
```
- [ ] Links com aria-label
- [ ] Buttons com aria-label
- [ ] Images com alt text descritivo

#### InteractiveTimeline
```tsx
// Adicionar role e aria-label em seções
<section
  aria-label="Roadmap de desenvolvimento"
  role="list"
>
```
- [ ] Section com aria-label
- [ ] Itens com role="listitem"
- [ ] Status com aria-live

#### ResourceGrid
```tsx
// Adicionar aria em filtros e search
<input
  type="text"
  aria-label="Buscar recursos"
  aria-describedby="search-help"
  placeholder="Busque..."
/>
```
- [ ] Search input com aria-label
- [ ] Filter buttons com aria-pressed
- [ ] Results count com aria-live

### 5.3: Testar com Screen Reader

```bash
# Baixar NVDA (grátis)
# nvaccess.org → Download → Instalar

# Usar
# 1. Abrir página
# 2. Alt + N = ativar NVDA
# 3. Navegar com:
#    - Tab: próximo elemento
#    - H: próximo heading
#    - L: próximo link
#    - B: próximo botão
# 4. Escutar se tem sentido
```

---

## Seção 6: Web Vitals Monitoring (30 minutos)

### Integrar em app/layout.tsx:

```tsx
'use client';

import { useWebVitals } from '@/hooks/use-web-vitals';

export function Layout({ children }) {
  useWebVitals((vital) => {
    if (vital.rating === 'poor') {
      console.warn('[Web Vital Poor]', vital);
      // Enviar para analytics
    }
  });

  return <>{children}</>;
}
```

### Testar:

```bash
# 1. npm run build
# 2. npm run start
# 3. Abrir page
# 4. Verificar console para [Web Vital] messages
# 5. Lighthouse audit (F12 → Lighthouse)
```

**Métricas alvo:**
- [ ] LCP < 2.5s (verde)
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] FCP < 1.8s
- [ ] TTFB < 600ms

---

## Seção 7: Lighthouse Audit (1 hora)

### Executar Lighthouse:

```bash
# Método 1: Chrome DevTools
# 1. F12 → Lighthouse tab
# 2. Selecionar "Performance"
# 3. Clicar "Analyze page load"
# 4. Esperar resultado

# Método 2: CLI (recomendado)
npm install -g @lhci/cli@latest
lhci autorun
```

### Targets:
- [ ] Performance: 90+ (vermelho < 50, laranja 50-89, verde 90+)
- [ ] Accessibility: 95+ (WCAG AAA)
- [ ] Best Practices: 90+
- [ ] SEO: 90+

### Se não atingir:
1. Ler recomendações do Lighthouse
2. Implementar top 3 sugestões
3. Rodar novamente

---

## Seção 8: Focus Visible Testing (1 hora)

### Testar keyboard navigation:

```
1. Desligar mouse
2. Navegar com Tab
3. Verificar focus visible:
   - Outline azul 3px
   - Contraste claro
   - Sem desaparecer
4. Testar com Shift+Tab (backward)
5. Testar Escape em dropdowns/modals
```

**Elementos a testar:**
- [ ] Todos buttons
- [ ] Todos links
- [ ] Inputs em formulários
- [ ] Dropdowns/selects
- [ ] Modais (trap focus)

---

## Seção 9: Color Contrast Validation (30 minutos)

### Usar WebAIM Contrast Checker:

```
1. webaim.org/resources/contrastchecker
2. Para cada cor de texto:
   - Copiar hex foreground
   - Copiar hex background
   - Colar em checker
   - Verificar ratio ≥ 7:1 (AAA)
3. Se falhar, ajustar cores
```

**Cores a validar:**
- [ ] Body text vs background
- [ ] Headings vs background
- [ ] Links vs background
- [ ] Buttons vs background
- [ ] Captions vs background

---

## Seção 10: Performance Budget (30 minutos)

### Configurar em package.json:

```json
{
  "scripts": {
    "build": "next build",
    "analyze": "ANALYZE=true next build"
  }
}
```

### Bundle size targets:
- [ ] Main bundle: < 200KB
- [ ] Page bundles: < 50KB cada
- [ ] Images: < 100KB por imagem

---

## Resumo de Tempo

```
Seção 1 (Setup):         ✅ 30 min (DONE)
Seção 2 (Images):        ⏳ 1-2 h (PRÓXIMO)
Seção 3 (Code Split):    ⏳ 1 h
Seção 4 (Lazy Load):     ⏳ 30 min
Seção 5 (A11y):          ⏳ 2-3 h
Seção 6 (Web Vitals):    ⏳ 30 min
Seção 7 (Lighthouse):    ⏳ 1 h
Seção 8 (Focus):         ⏳ 1 h
Seção 9 (Contrast):      ⏳ 30 min
Seção 10 (Budget):       ⏳ 30 min
────────────────────────────────────
TOTAL:                   ~8-10 h
```

---

## Próximos Passos

### Hoje:
- [ ] Completar Seção 1 (✅ DONE)
- [ ] Começar Seção 2 (Images)

### Esta Semana:
- [ ] Seções 2-4 (Image, Code Split, Lazy Load)
- [ ] Testar com Lighthouse

### Próxima Semana:
- [ ] Seções 5-10 (A11y, Web Vitals, Validation)
- [ ] Atingir targets: Perf 90+, A11y 95+

### Antes de Deploy:
- [ ] Todos checkboxes marcados
- [ ] Lighthouse 90+ em todas métricas
- [ ] axe DevTools 0 violations
- [ ] Screen reader testado

---

## Dúvidas Frequentes

**P: Preciso converter TODAS imagens para WebP?**
R: Recomendado. WebP é 25-35% menor com mesma qualidade.

**P: Dynamic imports quebram SEO?**
R: Não, pois SSR=true. Componentes são renderizados no servidor.

**P: Quanto tempo leva Seção 5 (A11y)?**
R: 2-3 horas. É a mais trabalhosa, mas a mais importante.

**P: Posso pular alguma seção?**
R: Seção 1, 5, 7 são críticas. Outras são melhorias.

---

**Status:** 25% concluído  
**Próximo:** Seção 2 - Image Optimization  
**Data Target:** Esta semana
