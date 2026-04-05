# Design System — FoundLab Website

## Tokens CSS (globals.css)

Todos os tokens usam OKLCH. O tema é escuro por padrão (não há toggle de tema).

```css
:root {
  --background:           oklch(0.06 0.008 260);  /* quase-preto azulado */
  --foreground:           oklch(0.94 0.005 90);   /* quase-branco quente */
  --card:                 oklch(0.09 0.008 260);
  --card-foreground:      oklch(0.94 0.005 90);
  --secondary:            oklch(0.12 0.008 260);  /* containers */
  --muted:                oklch(0.12 0.008 260);
  --muted-foreground:     oklch(0.55 0.015 90);   /* texto secundário */
  --border:               oklch(0.18 0.008 260);  /* bordas sutis */
  --input:                oklch(0.14 0.008 260);
  --radius:               0.25rem;                /* border-radius padrão */
}
```

## Tipografia

| Variável CSS | Font Family | Tailwind Class | Uso |
|---|---|---|---|
| `--font-sans` | Instrument Sans | `font-sans` (padrão) | Corpo, UI |
| `--font-mono` | JetBrains Mono | `font-mono` | Código, labels técnicos, dados |
| `--font-display` | Instrument Serif | `font-display` | Títulos hero, display |

**Aplicação em layout.tsx:**
```tsx
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: '--font-instrument' });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: '--font-instrument-serif' });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: '--font-jetbrains' });
```

## Paleta de Acento — Gradiente Indigo

Usada em animações de letras, badges e highlights técnicos:
```
#e0e7ff  (indigo-100)
#c7d2fe  (indigo-200)
#a5b4fc  (indigo-300)
#818cf8  (indigo-400)
#6366f1  (indigo-500)
```

## Escala de Spacing

Usar múltiplos de 4px (padrão Tailwind). Padrões de seção:
- `py-32` — padding vertical de seções padrão
- `py-24` — seções compactas
- `px-6 lg:px-8` — padding horizontal responsivo
- `max-w-[1200px] mx-auto` — container padrão
- `max-w-[1400px] mx-auto` — container wide (hero)

## Border Radius

`--radius: 0.25rem` — bordas muito sutis, look técnico/angular.

| Classe | Valor |
|--------|-------|
| `rounded-sm` | 0.125rem |
| `rounded` | 0.25rem |
| `rounded-lg` | 0.25rem |
| `rounded-xl` | 0.5rem |
| `rounded-2xl` | 0.75rem |

A nav usa `rounded-2xl` ao fazer scroll — exceção intencional para look "floating pill".

## Classes de Animação

```css
/* Fade in com translate */
transition-all duration-700
opacity-0 translate-y-8   /* estado inicial */
opacity-100 translate-y-0 /* estado visível */

/* Stagger padrão */
style={{ transitionDelay: `${index * 100}ms` }}

/* Blur/opacity (hero word animation) */
/* Implementado via canvas/requestAnimationFrame — ver hero-section.tsx */
```

## Componentes UI (shadcn/ui)

Todos em `components/ui/`. Não modificar estes arquivos.
Componentes disponíveis (seleção relevante):
- `Button` — com variants: default, ghost, outline
- `Badge` — para tags e labels
- `Card`, `CardHeader`, `CardContent` — containers
- `Accordion` — FAQ e conteúdo colapsável

## Iconografia

Usar **lucide-react** exclusivamente. Ícones mais usados no projeto:
```tsx
import { Shield, Lock, Eye, FileCheck, ArrowUpRight, 
         ArrowRight, Check, Zap, Menu, X } from "lucide-react";
```

## Padrões Visuais Recorrentes

### Fundo de seção com grid sutil
```tsx
<div className="absolute inset-0 opacity-5"
     style={{
       backgroundImage: `linear-gradient(to right, oklch(0.94 0.005 90) 1px, transparent 1px),
                         linear-gradient(to bottom, oklch(0.94 0.005 90) 1px, transparent 1px)`,
       backgroundSize: '64px 64px'
     }} />
```

### Card técnico (dark border + hover)
```tsx
<div className="border border-border bg-secondary rounded-lg p-6 
                hover:border-foreground/20 transition-colors duration-300">
```

### Badge/label de conformidade
```tsx
<span className="font-mono text-xs text-muted-foreground border border-border 
                 rounded px-2 py-0.5">
  CMN 5.274/2025
</span>
```

### Seção com fundo preto absoluto
Usado em: footer, seções de impacto máximo
```tsx
<section className="relative bg-black">
```

### Número de feature (estilo "01", "02"...)
```tsx
<span className="font-mono text-4xl font-bold text-foreground/10">01</span>
```

## Responsividade

O site usa breakpoints Tailwind padrão:
- `md:` — 768px (tablet)
- `lg:` — 1024px (desktop)
- `xl:` — 1280px

Padrão de grid:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
```

## Imagens Externas

O footer usa imagem do Vercel Blob Storage:
```
https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2810%29-UnDKstODkIENp5xqTYUEpt0Sm8tNOw.png
```
(paisagem bioluminescente — identidade visual de natureza + tecnologia)

Para novas imagens, usar `/public/images/` com referência `/images/filename.jpg`.