---
name: foundlab-website-builder
description: >
  Skill especializada para criar, editar e finalizar o website da FoundLab Tecnologia.
  Use SEMPRE que o usuário mencionar: seção do site, landing page, componente do website,
  copy do site, hero, pricing, footer, navigation, ou qualquer parte visual/textual do
  site da FoundLab. Ative também quando o usuário pedir para "atualizar o site", "criar
  nova seção", "ajustar o texto", "mudar o copy", "adicionar bloco", "refatorar componente"
  ou qualquer variante de edição do frontend da FoundLab. Esta skill conhece a arquitetura
  completa, design system, brand voice e todos os padrões de componentes — não entregue
  código genérico, entregue código que encaixa perfeitamente no projeto existente.
---

# FoundLab Website Builder

Skill para trabalhar no website da FoundLab com contexto completo do projeto.
Antes de gerar qualquer código, leia os arquivos de referência relevantes abaixo.

## Stack Técnica

- **Framework**: Next.js 15 (App Router) — `app/` directory, `"use client"` explícito
- **Linguagem**: TypeScript strict
- **Styling**: Tailwind CSS v4 com `@import 'tailwindcss'` (não `@tailwind base`)
- **Componentes**: shadcn/ui — todos em `components/ui/`
- **Fontes**: Instrument Sans (sans), Instrument Serif (display), JetBrains Mono (mono)
- **Deploy**: Vercel — Analytics via `@vercel/analytics/next`
- **Animações**: Canvas API, requestAnimationFrame, IntersectionObserver (sem Framer Motion)

## Estrutura de Arquivos

```
app/
  globals.css        — design tokens OKLCH, Tailwind theme
  layout.tsx         — fontes, metadata, Analytics
  page.tsx           — composição de todas as seções

components/
  landing/           — seções da landing page (um arquivo por seção)
  ui/                — shadcn/ui components (não editar)
  theme-provider.tsx
```

## Padrões Obrigatórios de Componente

Todo componente de seção DEVE seguir este padrão exato:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

// Dados como constantes tipadas no topo do arquivo
const items = [ ... ];

// Sub-componentes visuais quando necessário (Canvas, Animations)
function VisualElement() { ... }

// Export nomeado, nunca default
export function XxxSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // IntersectionObserver para animação on-scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="section-id" className="relative py-32 bg-background">
      {/* Conteúdo */}
    </section>
  );
}
```

## Design System — Tokens Essenciais

Leia `references/design-system.md` para a lista completa de tokens CSS.
Os mais usados:

| Token | Valor | Uso |
|-------|-------|-----|
| `bg-background` | oklch(0.06) — quase-preto azulado | Fundo padrão |
| `text-foreground` | oklch(0.94) — quase-branco | Texto principal |
| `text-muted-foreground` | oklch(0.55) | Texto secundário |
| `border-border` | oklch(0.18) | Bordas sutis |
| `bg-secondary` | oklch(0.12) | Cards, containers |
| `font-mono` | JetBrains Mono | Código, labels técnicos |
| `font-display` | Instrument Serif | Títulos elegantes |

**Paleta de Acento (gradiente indigo):**
```
#e0e7ff → #c7d2fe → #a5b4fc → #818cf8 → #6366f1
```
Usada em: hero letter animation, highlights, badges técnicos.

## Brand Voice & Copy

Leia `references/brand.md` para o guia completo de copy e messaging.

**Tagline**: *Store Nothing. Prove Everything.*
**Categoria de produto**: ATI — Auditable Trust Infrastructure
**Produto principal**: REX Guard + Protocolo Veritas

**Tom**: técnico-assertivo. Sem marketing vazio. Cada frase deve ter lastro em
arquitetura real (TEE, KMS, WORM, mTLS, DEO, SIGKILL, SEV-SNP).

**Conformidades mencionadas sempre**: CMN 5.274/2025, LGPD, GDPR, SOC 2, ISO 27001
**Targets primários**: Bancos regulados pelo BACEN — Bradesco, BTG Pactual, tier-1

## Seções Existentes

Leia `references/sections-inventory.md` para o inventário completo com props,
animações e IDs de cada seção.

| Arquivo | ID âncora | Propósito |
|---------|-----------|-----------|
| `navigation.tsx` | — | Nav fixa com scroll shrink |
| `hero-section.tsx` | — | Acima da dobra, blur word animation |
| `features-section.tsx` | `#features` | 4 features numeradas + canvas particles |
| `how-it-works-section.tsx` | `#how-it-works` | 3 passos (Ingestão → Processamento → Aniquilação) + code preview |
| `infrastructure-section.tsx` | `#infra` | Arquitetura GCP/TEE |
| `metrics-section.tsx` | — | Contadores animados |
| `integrations-section.tsx` | `#integrations` | Logos do ecossistema |
| `security-section.tsx` | `#security` | 4 pilares de segurança + certifications |
| `testimonials-section.tsx` | — | Depoimentos enterprise |
| `pricing-section.tsx` | `#pricing` | 3 planos: POC / GCP Marketplace / On-Premise |
| `cta-section.tsx` | — | Call to action final |
| `footer-section.tsx` | — | Links + imagem panorâmica bioluminescente |

## Animações — Padrões Recorrentes

### 1. On-scroll fade-in
```tsx
className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
```

### 2. Stagger delay por índice
```tsx
style={{ transitionDelay: `${index * 100}ms` }}
```

### 3. Canvas partículas (ver features-section.tsx como referência)
- `useRef<HTMLCanvasElement>`
- `requestAnimationFrame` loop
- Mouse interaction via `mouseRef`
- Cleanup: `cancelAnimationFrame` no return do useEffect

### 4. Contador animado (ver metrics-section.tsx)
- `useEffect` com `setInterval`
- Interpolação linear até o valor alvo

## Como Criar uma Nova Seção

1. Criar `components/landing/nova-section.tsx`
2. Seguir o padrão de componente acima (IntersectionObserver + isVisible)
3. Adicionar dados como constantes tipadas no topo
4. Exportar como named export: `export function NovaSection()`
5. Importar e adicionar em `app/page.tsx` na posição correta
6. Adicionar link na navegação em `navigation.tsx` se for seção principal

## Como Editar Copy Existente

1. Localizar as constantes de dados no topo do arquivo da seção
2. Editar diretamente — não tocar na lógica de animação/interação
3. Manter tom técnico-assertivo (ver `references/brand.md`)
4. Termos técnicos em inglês/sigla: TEE, KMS, WORM, mTLS, DEO, SIGKILL são intencionais

## Como Adicionar ao page.tsx

```tsx
// app/page.tsx — sempre manter esta ordem:
<Navigation />
<HeroSection />
<FeaturesSection />
<HowItWorksSection />
<InfrastructureSection />
<MetricsSection />
<IntegrationsSection />
<SecuritySection />
<TestimonialsSection />
<PricingSection />
<CtaSection />
// Nova seção aqui antes do footer
<FooterSection />
```

## Checklist de Qualidade

Antes de entregar qualquer componente:
- [ ] `"use client"` no topo
- [ ] Dados tipados como `const` array no topo do arquivo
- [ ] `IntersectionObserver` com cleanup (`observer.disconnect()`)
- [ ] Classes Tailwind usam tokens do design system, não valores hardcoded
- [ ] Animações: `transition-all duration-700` + `opacity`/`translate-y`
- [ ] `font-mono` para labels técnicos, `font-display` para títulos hero
- [ ] IDs de âncora em inglês kebab-case (ex: `id="new-section"`)
- [ ] Export nomeado (não `export default`) 