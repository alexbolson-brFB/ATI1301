# Lighthouse Audit Checklist - Fase 4

## Objetivo: 90+ em Todas Métricas

```
Performance:    >= 90
Accessibility:  >= 95 (WCAG AAA)
Best Practices: >= 90
SEO:            >= 90
PWA:            >= 90
```

---

## Como Executar Lighthouse

### Opção 1: Chrome DevTools (Fácil - 5 min)
```
1. Abrir site no Chrome
2. F12 → Lighthouse
3. Selecionar "Performance"
4. Clicar "Analyze page load"
5. Aguardar resultado
```

### Opção 2: CLI (Preciso - 10 min)
```bash
# Instalar
npm install -g @lhci/cli

# Configurar
npx lhci wizard

# Executar
npx lhci autorun
```

### Opção 3: Cloud (Online - 2 min)
```
1. Ir: PageSpeed Insights
2. Digitar URL
3. Executar
```

---

## Performance Checklist (Target: 90+)

### First Contentful Paint (FCP) - Target: 1.8s

```
❌ Ruim: > 2.5s
⚠️  Média: 1.8s - 2.5s
✅ Bom: < 1.8s

Se > 2.5s:
- [ ] Remover CSS crítico não-usado
- [ ] Minificar CSS
- [ ] Preload fonts
- [ ] Usar dynamic imports
```

**Ações:**
- [ ] `npm run build` para minificar CSS
- [ ] Verificar CSS em DevTools → Coverage
- [ ] Remover classes não usadas

---

### Largest Contentful Paint (LCP) - Target: 2.5s

```
❌ Ruim: > 4s
⚠️  Média: 2.5s - 4s
✅ Bom: < 2.5s

Se > 2.5s:
- [ ] Otimizar images (WebP)
- [ ] Lazy load abaixo da dobra
- [ ] Preload hero image
- [ ] Code splitting
```

**Ações:**
- [ ] Converter imagens para WebP (↓ LCP 30-40%)
- [ ] `priority={true}` na hero image
- [ ] Aplicar dynamic imports
- [ ] Executar Lighthouse novamente

---

### Cumulative Layout Shift (CLS) - Target: < 0.1

```
❌ Ruim: > 0.25
⚠️  Média: 0.1 - 0.25
✅ Bom: < 0.1

Se > 0.1:
- [ ] Reservar espaço para images
- [ ] Não injetar ads/modais depois load
- [ ] Fixar altura de containers
- [ ] Evitar web fonts não otimizadas
```

**Ações:**
- [ ] Adicionar `aspect-ratio` em images
- [ ] Usar `Suspense` com fallback de mesma altura
- [ ] Não usar `position: absolute` para layout
- [ ] Testar com DevTools → Performance

---

### Time to Interactive (TTI) - Target: < 3.5s

```
❌ Ruim: > 5s
⚠️  Média: 3.5s - 5s
✅ Bom: < 3.5s

Se > 3.5s:
- [ ] Reduzir JavaScript
- [ ] Defer não-crítico
- [ ] Lazy load componentes
- [ ] Minificar/compress
```

**Ações:**
- [ ] Aplicar code splitting (reduz -50% JS)
- [ ] Usar `dynamic()` com suspense
- [ ] Minificar JavaScript
- [ ] Defer Google Fonts

---

### Speed Index - Target: < 3.5s

```
Detecta quanto tempo leva página parecer completa

Se > 3.5s:
- [ ] Aplicar todas ações acima
- [ ] Verificar recursos lerdos
```

---

## Accessibility Checklist (Target: 95+)

### WCAG AAA Standards

```
✅ Focus visible (3px outline) - feito
✅ Color contrast 4.5:1 - feito
✅ Alt text em images
✅ ARIA labels
✅ Heading hierarchy
✅ Keyboard navigation
✅ prefers-reduced-motion
```

**Ações:**
- [ ] Executar axe DevTools
- [ ] Verificar cada erro
- [ ] Fixar no código
- [ ] Verificar novamente

---

### Manual A11y Test (10 min)

```
1. Desabilitar mouse, navegar com Tab/Enter
   [ ] Todos elementos acessíveis
   [ ] Ordem lógica de focus
   [ ] Focus visible em tudo

2. Aumentar zoom para 200%
   [ ] Sem overflow horizontal
   [ ] Texto legível
   [ ] Botões clicáveis

3. Ligar screen reader (NVDA/VoiceOver)
   [ ] Menu se anuncia corretamente
   [ ] Headings audíveis
   [ ] Alt text lido

4. Testar com cores daltônicas
   [ ] Sem confusão de cores
   [ ] Usar padrões além de cor
```

---

### Tools Integradas

```
✅ axe DevTools
   - Instalar extensão Chrome
   - Clicar "Scan"
   - Fixar violations

✅ Lighthouse A11y
   - DevTools → Lighthouse
   - Rodar "Accessibility"
   - Seguir sugestões

✅ WAVE
   - wave.webaim.org
   - Inserir URL
   - Verificar errors
```

---

## Best Practices Checklist (Target: 90+)

```
[ ] Usar HTTPS (já feito)
[ ] Sem deprecated APIs
[ ] Sem console errors/warnings
[ ] Sem broken links
[ ] Sem JavaScript errors
[ ] Cache headers corretos
```

**Ações:**
- [ ] Abrir DevTools Console
- [ ] Fixar warnings vermelhos
- [ ] Verificar Network → 404s

---

## SEO Checklist (Target: 90+)

```
[ ] Meta description
[ ] Viewport config
[ ] Title tag
[ ] Heading hierarchy (h1 → h2 → h3)
[ ] Image alt text
[ ] Mobile responsive
[ ] Page speed
[ ] Structured data (opcional)
```

**Ações:**
- [ ] Verificar `<head>` tags
- [ ] Adicionar `viewport` meta
- [ ] Garantir h1 em cada página
- [ ] Testar mobile responsivo

---

## Fase 4 Optimization Checklist

### Seção 1: Performance Monitoring ✅
- [x] useWebVitals hook
- [x] WebVitalsDisplay component
- [x] Performance monitor hook

### Seção 2: Image Optimization 🔄
- [ ] Converter para WebP
- [ ] Atualizar componentes
- [ ] Usar next/image
- [ ] Testar Lighthouse
- [ ] Ganho esperado: +10-15 points

### Seção 3: Code Splitting 🔄
- [ ] Identificar componentes pesados
- [ ] Aplicar dynamic imports
- [ ] Testar bundle
- [ ] Testar Lighthouse
- [ ] Ganho esperado: +10-15 points

### Seção 4: Lighthouse Audit (Este)
- [ ] Rodar Lighthouse inicial
- [ ] Documentar baseline
- [ ] Aplicar otimizações
- [ ] Rodar novamente
- [ ] Alcançar 90+ todas métricas

---

## Roteiro Prático (4h)

### Hora 1: Baseline
```
1. Rodar Lighthouse inicial (DevTools)
2. Documentar scores
3. Anotar top 5 issues
```

### Hora 2: Images
```
1. Converter 5-10 imagens para WebP (30 min)
2. Atualizar componentes (20 min)
3. Rodar Lighthouse (10 min)
```

### Hora 3: Code Splitting
```
1. Identificar 5 componentes pesados (15 min)
2. Aplicar dynamic imports (30 min)
3. Testar bundle com ANALYZE (10 min)
4. Rodar Lighthouse (5 min)
```

### Hora 4: Final Polish
```
1. Fixar warnings vermelhos (20 min)
2. Accessibility manual test (20 min)
3. Deploy checklist (10 min)
4. Documentar resultados (10 min)
```

---

## Exemplo: Antes vs Depois

### Antes Otimizações (Baseline)
```
Performance:    68
Accessibility:  92
Best Practices: 83
SEO:           100
─────────────────────
Problemas:
- LCP: 3.8s
- FID: 150ms
- CLS: 0.15
- Main JS: 180KB
- Images: 500KB
```

### Depois Otimizações (Meta)
```
Performance:    92
Accessibility:  98
Best Practices: 95
SEO:           100
─────────────────────
Melhorias:
- LCP: 2.1s (-45%)
- FID: 85ms (-43%)
- CLS: 0.08 (-47%)
- Main JS: 48KB (-73%)
- Images: 120KB (-76%)
```

---

## Métricas Principais

### Web Vitals (Core Web Vitals)
```
LCP (Largest Contentful Paint)
├─ Good: < 2.5s (75th percentile)
├─ Needs Improvement: 2.5s - 4s
└─ Poor: > 4s

FID (First Input Delay)
├─ Good: < 100ms (75th percentile)
├─ Needs Improvement: 100ms - 300ms
└─ Poor: > 300ms

CLS (Cumulative Layout Shift)
├─ Good: < 0.1
├─ Needs Improvement: 0.1 - 0.25
└─ Poor: > 0.25
```

---

## Deploy Checklist

Antes de fazer deploy, verificar:

```
[ ] Lighthouse Performance >= 90
[ ] Lighthouse Accessibility >= 95
[ ] Lighthouse Best Practices >= 90
[ ] Lighthouse SEO >= 90
[ ] axe DevTools: 0 violations
[ ] WAVE: 0 errors
[ ] Console: 0 errors
[ ] Keyboard nav: funcional
[ ] Mobile responsive: 100%
[ ] Images otimizadas
[ ] CSS minificado
[ ] JS minificado
[ ] Cache headers corretos
[ ] Meta tags completas
```

---

## Recursos

- [Lighthouse Guide](https://developers.google.com/web/tools/lighthouse)
- [Web Vitals](https://web.dev/vitals/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WebAIM WAVE](https://wave.webaim.org/)

---

## Próximas Seções (Fase 4)

1. ✅ Web Vitals Monitoring
2. ✅ Acessibilidade
3. ✅ Image Optimization (guia)
4. ✅ Code Splitting (guia)
5. ✅ Lighthouse Audit (este)
6. ⏳ Performance Budget
7. ⏳ CSS Optimization
8. ⏳ Font Loading
9. ⏳ Caching Strategy
10. ⏳ Deployment Final

---

## Status Fase 4

```
Componentes:     4 novos (401 linhas) ✅
Hooks:          5 novos (357 linhas) ✅
Docs:           7 guias (2,400 linhas) ✅
Performance:    Pronto para testar 🔄
────────────────────────────────────────
Total:          3,158 linhas + testing
Progresso:      70% → 85% (com otimizações)
```

---

**Status:** Fase 4 - Lighthouse Audit (Seção 4/10)  
**Tempo Investido:** 0h (pronto para começar)  
**Tempo Estimado:** 3-4 horas  
**Ganho Esperado:** +20-30 Lighthouse points (total)
