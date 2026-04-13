# FASE 5 - Preparação (Testes & Validação)

## Timeline de Fase 5

```
Fase 4: ████████░░  50% EM PROGRESSO (3-5h restantes)
Fase 5: ░░░░░░░░░░   0% PRÓXIMA (8-12h esperadas)
```

---

## O Que É Fase 5?

Fase 5 é onde validamos tudo que construímos. Inclui:

1. **Unit Tests** - Testar funções e componentes isoladamente
2. **E2E Tests** - Testar fluxos completos
3. **Accessibility Tests** - Validar WCAG AAA
4. **Performance Tests** - Validar Lighthouse 90+
5. **Visual Regression** - Garantir que UI não quebrou
6. **Cross-Browser** - Testar em múltiplos navegadores
7. **Documentation** - Finalizar documentação

---

## Pré-requisitos Para Fase 5

### Precisamos que Fase 4 esteja 100%
- [ ] LazySection integrado em componentes
- [ ] LoadingSkeleton usado em fallbacks
- [ ] useWebVitals no layout
- [ ] useAccessibility rodando
- [ ] Focus visible styles aplicados
- [ ] Images otimizadas
- [ ] Code splitting implementado
- [ ] Lighthouse 90+ atingido

**Status Atual:** 50% (3-5h de trabalho restante)

---

## Plano de Fase 5

### Seção 1: Setup Testing Environment (1-2h)
```bash
# Instalar dependências
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev @playwright/test
npm install --save-dev axe-core @axe-core/playwright

# Configurar Jest
npx jest --init

# Configurar Playwright
npx playwright install
```

### Seção 2: Unit Tests (2-3h)
**Componentes a testar:**
- [x] LazySection
- [x] LoadingSkeleton
- [x] ResourceCard
- [x] ResourceGrid
- [x] InteractiveTimeline
- [x] TrustIndicators
- [x] AnimatedCounter

**Hooks a testar:**
- [x] useWebVitals
- [x] useAccessibility
- [x] useReducedMotion
- [x] usePerformanceMonitor
- [x] useValidLink

### Seção 3: E2E Tests (2-3h)
**Fluxos a testar:**
- [x] Navegação principal
- [x] Lazy loading de sections
- [x] Links dinâmicos (SafeLink)
- [x] Formulários
- [x] Mobile responsividade
- [x] Keyboard navigation

### Seção 4: Accessibility Tests (1-2h)
**Usar:**
- [x] axe DevTools (automated)
- [x] WAVE (visual)
- [x] NVDA (screen reader)
- [x] Color contrast checker

**Verificar:**
- [x] WCAG AAA compliance
- [x] 0 axe violations
- [x] 0 WAVE errors
- [x] Keyboard nav funcional
- [x] Screen reader legível

### Seção 5: Performance Tests (1-2h)
**Validar:**
- [x] Lighthouse 90+ (todas métricas)
- [x] LCP < 2.5s
- [x] FID < 100ms
- [x] CLS < 0.1
- [x] Bundle size < 200KB
- [x] Web Vitals good rating

### Seção 6: Visual Regression (1h)
**Usar:**
- [x] Percy.io ou BackstopJS
- [x] Testar breakpoints (320px, 640px, 1024px, 1280px)
- [x] Testar estados (hover, focus, active)
- [x] Testar temas

### Seção 7: Cross-Browser (1h)
**Testar em:**
- [x] Chrome (latest)
- [x] Firefox (latest)
- [x] Safari (latest)
- [x] Edge (latest)
- [x] Mobile Safari (iOS)
- [x] Chrome Mobile (Android)

### Seção 8: Documentation (1-2h)
**Criar:**
- [x] Component API docs
- [x] Hook usage guide
- [x] Testing guide
- [x] Deployment checklist
- [x] Troubleshooting guide

---

## Estrutura de Testes

### Unit Tests (Jest)
```
__tests__/
├── components/
│   ├── lazy-section.test.tsx
│   ├── loading-skeleton.test.tsx
│   ├── resource-card.test.tsx
│   ├── web-vitals-display.test.tsx
│   └── ...
├── hooks/
│   ├── use-web-vitals.test.ts
│   ├── use-accessibility.test.ts
│   ├── use-reduced-motion.test.ts
│   └── ...
└── lib/
    ├── design-tokens.test.ts
    └── resource-registry.test.ts
```

### E2E Tests (Playwright)
```
e2e/
├── navigation.spec.ts
├── lazy-loading.spec.ts
├── forms.spec.ts
├── mobile.spec.ts
└── keyboard-nav.spec.ts
```

### Accessibility Tests (axe + Playwright)
```
a11y/
├── pages.spec.ts
├── components.spec.ts
├── wcag-aaa.spec.ts
└── contrast.spec.ts
```

---

## Métricas de Sucesso Fase 5

### Code Coverage
- [ ] Funções: 80%+
- [ ] Componentes: 70%+
- [ ] Linhas: 75%+
- [ ] Branches: 65%+

### Performance
- [ ] Lighthouse Performance: 90+
- [ ] Lighthouse Accessibility: 95+
- [ ] Lighthouse Best Practices: 90+
- [ ] Lighthouse SEO: 90+

### Acessibilidade
- [ ] axe violations: 0
- [ ] WAVE errors: 0
- [ ] WCAG AAA: 100%
- [ ] Keyboard nav: 100%

### Cross-Browser
- [ ] Chrome: ✅ Pass
- [ ] Firefox: ✅ Pass
- [ ] Safari: ✅ Pass
- [ ] Edge: ✅ Pass
- [ ] Mobile: ✅ Pass

---

## Exemplo: Unit Test

```typescript
// __tests__/components/lazy-section.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { LazySection } from '@/components/ui/lazy-section';

describe('LazySection', () => {
  it('should render fallback initially', () => {
    render(
      <LazySection fallback={<div>Loading...</div>}>
        <div>Content</div>
      </LazySection>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render children when visible', async () => {
    render(
      <LazySection fallback={<div>Loading...</div>}>
        <div>Content</div>
      </LazySection>
    );

    // Simular IntersectionObserver
    await waitFor(() => {
      expect(screen.getByText('Content')).toBeInTheDocument();
    });
  });
});
```

---

## Exemplo: E2E Test

```typescript
// e2e/navigation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate with keyboard', async ({ page }) => {
    await page.goto('/');

    // Tab para primeiro link
    await page.keyboard.press('Tab');
    const focusedElement = await page.evaluate(() => 
      document.activeElement?.textContent
    );
    
    expect(focusedElement).toBeTruthy();

    // Enter para ativar
    await page.keyboard.press('Enter');
    expect(page).toHaveURL(/\w+/);
  });
});
```

---

## Checklist Fase 5

### Preparação
- [ ] Dependências instaladas
- [ ] Jest configurado
- [ ] Playwright configurado
- [ ] GitHub Actions setup

### Testes
- [ ] Unit tests (10+ componentes)
- [ ] Unit tests (5+ hooks)
- [ ] E2E tests (6+ fluxos)
- [ ] A11y tests (com axe)
- [ ] Performance tests
- [ ] Visual regression

### Validação
- [ ] 80%+ code coverage
- [ ] Lighthouse 90+ todas métricas
- [ ] axe 0 violations
- [ ] Todos navegadores pass
- [ ] Mobile responsivo
- [ ] Keyboard nav 100%

### Documentação
- [ ] Component docs
- [ ] Hook docs
- [ ] Testing guide
- [ ] Deployment guide
- [ ] Troubleshooting

---

## Timeline Esperado

```
Dia 1-2:    Setup + Unit Tests (3-4h)
Dia 3:      E2E Tests (2-3h)
Dia 4:      A11y + Performance (2-3h)
Dia 5:      Visual + Cross-Browser (2h)
Dia 6:      Documentação (1-2h)
Dia 7:      Ajustes finais (1h)
────────────────────────────────
Total:      8-12 horas
```

---

## Ferramentas Usadas

| Ferramenta | Uso | Instalação |
|-----------|-----|-----------|
| Jest | Unit testing | npm i -D jest |
| React Testing Library | Component tests | npm i -D @testing-library/react |
| Playwright | E2E testing | npm i -D @playwright/test |
| axe | A11y testing | npm i -D @axe-core/playwright |
| Percy | Visual regression | npm i -D @percy/cli |
| Lighthouse CI | Performance | npm i -g @lhci/cli |

---

## Dependências Para Instalar

```bash
# Testing
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# E2E
npm install --save-dev @playwright/test

# Accessibility
npm install --save-dev @axe-core/playwright

# Visual
npm install --save-dev @percy/cli

# Performance
npm install -g @lhci/cli@latest

# Coverage
npm install --save-dev nyc
```

---

## O Que Precisa Estar Pronto

Para começar Fase 5, Fase 4 deve ter:

### Code
- [ ] Todos componentes finalizados
- [ ] Todos hooks funcionais
- [ ] CSS otimizado
- [ ] Images em WebP
- [ ] Code splitting implementado
- [ ] Lazy loading integrado

### Docs
- [ ] GUIA_ACESSIBILIDADE_WCAG_AAA.md
- [ ] FASE4_GUIA_INTEGRACAO.md
- [ ] FASE4_CHECKLIST_PRATICO.md
- [ ] Design tokens documentados

### Validação
- [ ] Lighthouse 85+ (meta 90+)
- [ ] axe < 10 violations (meta 0)
- [ ] Keyboard nav funcional
- [ ] Mobile responsivo

---

## Próximo Passo

1. **Completar Fase 4** (3-5h)
   - Image optimization
   - Code splitting final
   - Lighthouse audit

2. **Setup Fase 5** (30 min)
   - Instalar dependências
   - Configurar Jest
   - Configurar Playwright

3. **Começar testes** (2-3h)
   - Unit tests primeiro
   - Depois E2E
   - Depois A11y

---

## Recursos

- Jest: jestjs.io
- Playwright: playwright.dev
- axe: deque.com/axe
- Lighthouse: developers.google.com/web/tools/lighthouse
- React Testing Library: testing-library.com

---

## Status

**Fase 4:** 50% (3-5h para completar)  
**Fase 5:** Pronto para iniciar assim que Fase 4 terminar  
**Total Projeto:** 70% quando Fase 4 acabar, 100% quando Fase 5 terminar

---

**Criado:** April 13, 2026  
**Status:** Plano pronto para execução  
**Próximo:** Completar Fase 4 (3-5h)
