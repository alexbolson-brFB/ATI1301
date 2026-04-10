# CLAUDE.md — FoundLab ATI · AI Assistant Guide

This file is the authoritative guide for Claude sessions working on this repository. Follow these instructions precisely in every session.

---

## 1. Project Overview

**FoundLab** is a deeptech company that built the first Programmable Trust Layer for Tier-1 financial institutions.

- **Product**: ATI — Auditable Trust Infrastructure
- **Tagline**: *"Store Nothing. Prove Everything."*
- **Dogma**: Trust is a Liability. Don't trust, verify.
- **Core Products**: REX Guard (execution engine) + Veritas Protocol (cryptographic attestation)
- **Clients**: Bradesco, BTG Pactual (Tier-1 Brazilian banks regulated by BACEN)

This landing page is a **technical mirror** of the engineering — not a marketing page. Every claim must be backed by real architecture (TEE, KMS, WORM, DEO, SIGKILL, SEV-SNP).

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript — Strict Mode (`any` is forbidden) |
| Styling | Tailwind CSS v4 + OKLCH CSS variables (dark-only theme) |
| UI Components | shadcn/ui (Radix primitives) — `components/ui/` |
| i18n | next-intl — pt-BR default, en secondary |
| Testing | Vitest + React Testing Library |
| Fonts | Instrument Sans (UI), Instrument Serif (Display), JetBrains Mono (Mono/Data) |
| Icons | lucide-react — **exclusive**, no other icon library |
| Analytics | @vercel/analytics/next |
| Deployment | Vercel Edge Network — Node.js >= 22.0.0 required |

---

## 3. Directory Structure

```
/
├── app/
│   └── [locale]/
│       ├── layout.tsx          Root layout: fonts, NextIntlClientProvider, Vercel Analytics, metadata
│       ├── page.tsx            Composes all 12 landing sections in order
│       ├── globals.css         OKLCH design tokens — DO NOT rename CSS variables
│       ├── animations.css      Custom keyframes (animate-scan, animate-fadeInOut, etc.)
│       └── not-found.tsx       404 handler
│
├── components/
│   ├── landing/                One file per section (12 sections total)
│   │   ├── navigation.tsx
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── how-it-works-section.tsx
│   │   ├── infrastructure-section.tsx
│   │   ├── metrics-section.tsx
│   │   ├── integrations-section.tsx
│   │   ├── security-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── pricing-section.tsx
│   │   ├── cta-section.tsx
│   │   └── footer-section.tsx
│   ├── ui/                     shadcn/ui — NEVER MODIFY THESE FILES
│   ├── language-switcher.tsx
│   └── theme-provider.tsx
│
├── hooks/
│   ├── use-mobile.ts           useIsMobile() — 768px breakpoint
│   └── use-toast.ts            Toast notification system
│
├── lib/
│   └── utils.ts                cn() — clsx + tailwind-merge
│
├── messages/
│   ├── en.json                 English translations (~230 keys)
│   └── pt.json                 Portuguese translations (~230 keys)
│
├── i18n/
│   └── request.ts              Server-side i18n config (dynamic locale loading)
│
├── __tests__/                  Vitest test files
│   └── hero-section.test.tsx
│
├── public/                     Static assets (logos, icons)
├── Gem CLI/                    AI assistant docs, skills, prompts, references — DO NOT DELETE
├── proxy.ts                    next-intl routing middleware (renamed from middleware.ts)
├── vitest.config.ts
├── vitest.setup.ts
├── components.json             shadcn/ui CLI configuration
└── package.json
```

---

## 4. Development Commands

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run start        # Run production server
npm run test         # Vitest single run
npm run test:watch   # Vitest watch mode
npm run lint         # ESLint
```

---

## 5. Code Conventions

### Naming

| What | Convention | Example |
|------|-----------|---------|
| React components | PascalCase | `HeroSection`, `LanguageSwitcher` |
| Files | kebab-case | `hero-section.tsx`, `use-mobile.ts` |
| Custom hooks | `use-` prefix | `use-mobile.ts` → `useIsMobile()` |
| Constants | UPPER_CASE | `MOBILE_BREAKPOINT = 768` |
| i18n keys | dot notation with section prefix | `nav.protocol`, `hero.eyebrow` |

### TypeScript

- Strict mode — **never use `any`**
- Type-only imports: `import type { Metadata } from "next"`
- Props typed via inline destructured types — no separate interface files for simple props
- `cn()` from `lib/utils.ts` for all conditional className merging

### React Patterns

- **Server Components by default** (Next.js 15 App Router)
- `"use client"` only when a component uses hooks (`useState`, `useEffect`, `useRef`) or event handlers
- **Named exports only** for all landing section components — never `export default`
- Data arrays defined as typed `const` at the top of each file
- Functional components only — no class components

### Mandatory Section Component Pattern

Every section in `components/landing/` MUST follow this structure:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
// other imports...

// Typed data constants at the top
const ITEMS = [
  { id: "01", title: "...", description: "..." },
] as const;

export function XxxSection() {
  const t = useTranslations("xxx");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // IntersectionObserver for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect(); // always cleanup
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-id"
      className="relative py-32 bg-background"
    >
      {/* content */}
    </section>
  );
}
```

---

## 6. Design System

### OKLCH Design Tokens (`app/globals.css`)

```css
--background:       oklch(0.06 0.008 260)   /* near-black blue — main bg */
--foreground:       oklch(0.94 0.005 90)    /* near-white warm — main text */
--card:             oklch(0.09 0.008 260)   /* card backgrounds */
--secondary:        oklch(0.12 0.008 260)   /* containers, secondary bg */
--muted-foreground: oklch(0.55 0.015 90)   /* secondary text */
--border:           oklch(0.18 0.008 260)   /* subtle borders */
--radius:           0.25rem                 /* angular/technical look */
```

### Typography

| Tailwind Class | Font | Usage |
|---------------|------|-------|
| `font-sans` (default) | Instrument Sans | Body, UI, labels |
| `font-display` | Instrument Serif | Hero headlines, display titles |
| `font-mono` | JetBrains Mono | Code snippets, technical labels, data values |

### Accent Palette (Indigo Gradient)

```
#e0e7ff (indigo-100) → #c7d2fe → #a5b4fc → #818cf8 → #6366f1 (indigo-500)
```

Used in: hero letter animation, technical badges, highlights.

### Spacing & Layout

```tsx
py-32              // standard section vertical padding
py-24              // compact sections
px-6 lg:px-8       // horizontal padding
max-w-[1200px] mx-auto   // standard container
max-w-[1400px] mx-auto   // wide container (hero)
```

### Animation Patterns

```tsx
// On-scroll fade-in (pair with IntersectionObserver isVisible state)
className={`transition-all duration-700 ${
  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
}`}

// Stagger delay by index
style={{ transitionDelay: `${index * 100}ms` }}
```

**Canvas particle effects** (`features-section.tsx` is the reference):
- `useRef<HTMLCanvasElement>` + `requestAnimationFrame` loop
- Always call `cancelAnimationFrame` in the `useEffect` cleanup
- Mouse interaction via a `mouseRef`

**Animated counters** (`metrics-section.tsx` is the reference):
- `useEffect` with `setInterval` + linear interpolation

### Design Rules

- **NO Framer Motion** — CSS animations and Canvas only
- **NO inline styles** for static values — use Tailwind classes
- **DO NOT modify** any file in `components/ui/` (managed by shadcn/ui CLI)
- Dark-mode only — there is no theme toggle and no light mode
- Subtle technical borders: `border border-border` with `hover:border-foreground/20`
- Section backgrounds alternate between `bg-background` and `bg-black` for impact

---

## 7. Internationalization (i18n)

- **ALL user-facing strings** must go through `useTranslations()` from `next-intl`
- **pt-BR** is the primary/default locale; `en` is secondary
- Middleware in `proxy.ts` handles locale detection and routing

```tsx
// In any client component:
const t = useTranslations("sectionName");
// Usage: t("eyebrow"), t("headline"), t("cta.primary")
```

- Message files: `messages/en.json` and `messages/pt.json`
- Key structure: `{ "sectionName": { "key": "value", "nested": { "key": "value" } } }`
- **Technical acronyms are NEVER translated**: TEE, KMS, WORM, DEO, mTLS, SEV-SNP, SIGKILL, etc.
- When adding a new section, always add keys to **both** `en.json` and `pt.json`

---

## 8. Section Inventory

Composition order in `app/[locale]/page.tsx`:

| Component | File | Anchor ID | Notes |
|-----------|------|-----------|-------|
| `Navigation` | `navigation.tsx` | — | Fixed top; shrinks on scroll >20px; mobile hamburger |
| `HeroSection` | `hero-section.tsx` | — | BlurWord animation + AsciiScene background |
| `FeaturesSection` | `features-section.tsx` | `#features` | 4 numbered features + Canvas particle visualization |
| `HowItWorksSection` | `how-it-works-section.tsx` | `#how-it-works` | 3 steps (Ingestão→Processamento→Aniquilação) + interactive code preview |
| `InfrastructureSection` | `infrastructure-section.tsx` | `#infra` | GCP/TEE architecture details |
| `MetricsSection` | `metrics-section.tsx` | — | Animated counters (IntersectionObserver) |
| `IntegrationsSection` | `integrations-section.tsx` | `#integrations` | GCP ecosystem logos with animation |
| `SecuritySection` | `security-section.tsx` | `#security` | 4 security pillars + compliance badges |
| `TestimonialsSection` | `testimonials-section.tsx` | — | Enterprise testimonials |
| `PricingSection` | `pricing-section.tsx` | `#pricing` | 3 plans: POC / GCP Marketplace / On-Premise |
| `CtaSection` | `cta-section.tsx` | — | Final conversion CTA |
| `FooterSection` | `footer-section.tsx` | — | Links + bioluminescent landscape image |

---

## 9. Adding a New Section

1. Create `components/landing/nova-section.tsx` following the mandatory pattern above
2. Export as a named export: `export function NovaSection()`
3. Add typed data constants at the top of the file
4. Import and add in `app/[locale]/page.tsx` at the correct position
5. If it's a primary navigation section, add an anchor link in `navigation.tsx`
6. Anchor ID format: `id="kebab-case-english"` (e.g., `id="new-section"`)
7. Add all user-facing strings to both `messages/en.json` and `messages/pt.json`

---

## 10. Testing

- Tests live in `/__tests__/`
- Framework: **Vitest** + **React Testing Library**
- Setup file: `vitest.setup.ts` (imports `@testing-library/jest-dom`)
- Mock next-intl in every component test:
  ```ts
  vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
  ```
- Mock browser APIs not available in jsdom (e.g., `IntersectionObserver`, `ResizeObserver`)
- Test component unmounting to detect memory leaks (critical for Canvas/RAF-heavy components)

---

## 11. Security (CRITICAL)

- **NEVER** expose secrets, API keys, or PII in any source file
- Pre-deploy check: scan all new files for static leaks before committing
- OWASP validation required: injection (A03), cryptographic failures (A02)
- `.gitignore` excludes all `.env*` variants — never commit environment files
- Regulatory compliance that the copy must reflect accurately:
  - **CMN 5.274/2025** — BACEN resolution (always include the number)
  - **BCB 538/2025** — Central Bank regulation
  - **LGPD** — Brazilian data protection law
  - **GDPR** — International coverage
  - **SOC 2 Type II** + **ISO 27001** — Technical certifications

---

## 12. Brand & Domain Glossary

Always use these exact terms — never paraphrase or translate:

| Term | Meaning |
|------|---------|
| **ATI** | Auditable Trust Infrastructure |
| **REX Guard** | Runtime Execution Guard (core processing engine) |
| **Veritas Protocol** | Cryptographic attestation protocol |
| **DEO** | Data Evidence Object (cryptographic hash of processed data) |
| **Zero-Persistência** | Zero data persistence (architectural principle — hyphenated) |
| **TEE** | Trusted Execution Environment (AMD SEV-SNP specifically) |
| **WORM** | Write-Once-Read-Many (BigQuery immutable audit ledger) |
| **Crypto-Shredding** | KMS key destruction mechanism (protocol CG-003) |
| **UmbrellaKMS** | Envelope encryption engine |
| **mTLS** | Mutual TLS transport protocol |
| **JIT** | Just-in-Time ephemeral machine identities |
| **VeritasChain** | SHA-256 hash-chaining audit trail |
| **Guardian AI** | AI governance layer (Vertex AI) |

### Copy Tone

- **Technical and assertive** — backed by real architecture, not marketing
- **Concise** — every word earns its place
- **No buzzwords** without substance

Correct: *"Dados sensíveis são processados exclusivamente em RAM isolada dentro de enclaves TEE. Nenhuma persistência em disco = nenhuma superfície de ataque."*

Wrong: *"Nossa plataforma inovadora oferece soluções de segurança de ponta."*

### Key Metrics (always accurate)

| Metric | Value |
|--------|-------|
| Data on disk | `0` |
| Cryptographic auditability | `100%` |
| Average processing latency | `<520ms` |
| Right to erasure (LGPD Art. 18) | `∞` |
| SLA | `99.99%` |
| GCP Marketplace deploy time | `4-8 weeks` |

---

## 13. Git Conventions

- **Conventional Commits**: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`
- Descriptive commit messages with implementation context
- Current active branch: `claude/add-claude-documentation-WG7Ab`
- Never push to `main` directly

---

## 14. What to AVOID

- **Framer Motion** or any third-party animation library
- **Modifying `components/ui/`** — managed by `shadcn/ui` CLI
- **Hardcoded user-facing strings** — all text goes through `useTranslations()`
- **`export default`** for landing section components (use named exports)
- **`any` type** in TypeScript
- **Inline styles for static values** — use Tailwind classes
- **Class components** — functional only
- **New npm dependencies** without strong justification
- **Speculative abstractions** — build for actual requirements, not hypothetical ones
- **Unnecessary comments/docstrings** on code you didn't change
- **Feature flags or backwards-compat shims** — just change the code

---

## 15. Reference Files (Gem CLI)

The `Gem CLI/` directory contains detailed reference documents. Consult them when needed:

| File | Content |
|------|---------|
| `Gem CLI/GEMINI.md` | Gemini AI directives (Portuguese) — equivalent to this file |
| `Gem CLI/Skills/skill.md` | Component patterns + quality checklist |
| `Gem CLI/Skills/References/design-system.md` | Full design token reference |
| `Gem CLI/Skills/References/brand.md` | Brand voice, CTAs, messaging rules |
| `Gem CLI/Skills/References/sections-inventory.md` | Detailed section specs (props, anchors, behaviors) |
| `Gem CLI/Skills/References/domain-knowledge.md` | SOLID, Big O, OWASP, cloud patterns |
| `Gem CLI/Cloud-SDK-Inventory.md` | GCP APIs, SDKs, service accounts |

---

*FoundLab · ATI · CLAUDE.md v1.0 · 2026-04-10*
