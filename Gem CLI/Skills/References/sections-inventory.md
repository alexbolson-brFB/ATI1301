# Inventário de Seções — FoundLab Landing Page

## Ordem no page.tsx

```
Navigation → Hero → Features → HowItWorks → Infrastructure → Metrics →
Integrations → Security → Testimonials → Pricing → CTA → Footer
```

---

## navigation.tsx

**Export**: `Navigation`
**ID âncora**: nenhum (nav global)

**Comportamento**:
- Fixa no topo (`fixed z-50`)
- Ao scroll > 20px: encolhe altura (h-20 → h-14), adiciona `backdrop-blur-xl`,
  bordas arredondadas (`rounded-2xl`), move para `top-4 left-4 right-4`
- Mobile: menu hamburguer com `Menu` / `X` icons

**Links de navegação**:
```ts
{ name: "Protocolo Veritas", href: "#features" }
{ name: "Arquitetura",       href: "#how-it-works" }
{ name: "Infraestrutura",    href: "#infra" }
{ name: "Ecossistema",       href: "#integrations" }
{ name: "Segurança",         href: "#security" }
```

**CTA**: "Solicitar Demo" (botão outline na nav)

---

## hero-section.tsx

**Export**: `HeroSection`
**ID âncora**: nenhum (primeira seção)

**Elementos chave**:
- `BlurWord` component: anima letras com blur + fade-in staggerado
  - Palavras cicladas: `["Verify", "Prove", "Attest", "Audit"]`
- `AsciiScene` (importado de `ascii-scene.tsx`): arte ASCII animada de fundo
- Headline principal com `font-display` (Instrument Serif)
- Badge "ATI — Auditable Trust Infrastructure"
- CTAs: "Solicitar POC" + "Ver Whitepaper"

---

## features-section.tsx

**Export**: `FeaturesSection`
**ID âncora**: `id="features"`
**Título da seção**: "Protocolo Veritas"

**Dados (4 features)**:
1. `01` — Processamento em Memória Volátil → "0 dados em disco"
2. `02` — Protocolo de Atestação → "100% auditabilidade criptográfica"
3. `03` — Extração de Rationale → "<520ms latência média"
4. `04` — Apagamento Termodinâmico → "∞ direito ao apagamento"

**Visual**: `ParticleVisualization` — canvas com dots flutuantes, mouse interaction

---

## how-it-works-section.tsx

**Export**: `HowItWorksSection`
**ID âncora**: `id="how-it-works"`
**Título da seção**: "Como Funciona"

**Dados (3 passos com code preview)**:
1. `01` — Ingestão via Reverse Proxy — código: `ati.ingest({ mode: 'ephemeral', ... })`
2. `02` — Processamento isolado em RAM — código: `session.process({ runtime: 'cloud-run-gen2', ... })`
3. `03` — Aniquilação com geração de prova — código: `foundlab.finalize({ destroy: 'SIGKILL', ... })`

**Interação**: clique no step muda o step ativo, exibindo o código correspondente

---

## infrastructure-section.tsx

**Export**: `InfrastructureSection`
**ID âncora**: `id="infra"`

Detalha a arquitetura GCP: Cloud Run Gen2, AMD SEV-SNP, BigQuery WORM,
Cloud KMS, VPC-SC perimeters.

---

## metrics-section.tsx

**Export**: `MetricsSection`
**ID âncora**: nenhum (seção de impacto visual)

**Métricas animadas** (counters com IntersectionObserver):
- Valores exatos: verificar no arquivo (números de latência, uptime, etc.)

---

## integrations-section.tsx

**Export**: `IntegrationsSection`
**ID âncora**: `id="integrations"`
**Título**: "Ecossistema"

Logos de integrações: Google Cloud, Vertex AI, BigQuery, Cloud Run, etc.
Seção mais longa do projeto (~15KB) — contém lógica de animação de logos.

---

## security-section.tsx

**Export**: `SecuritySection`
**ID âncora**: `id="security"`

**4 pilares de segurança**:
1. Enclaves Isolados (Shield) — AMD SEV-SNP
2. Identidades Efêmeras (Lock) — JIT identities
3. Auditoria Imutável (Eye) — WORM ledger
4. Lineage no Silício (FileCheck) — Hardware-enforced

**Badges de certificação**: SOC 2, ISO 27001, CMN 5.274, LGPD

---

## testimonials-section.tsx

**Export**: `TestimonialsSection`
**ID âncora**: nenhum

Depoimentos de executivos enterprise (bancos, fintechs).
⚠️ **Verificar**: se depoimentos são reais ou placeholder — atualizar conforme pipeline.

---

## pricing-section.tsx

**Export**: `PricingSection`
**ID âncora**: `id="pricing"`

**3 planos**:
| Plano | Preço | Destaque |
|-------|-------|---------|
| POC | Sob consulta | Não |
| GCP Marketplace | Via CUDs | **Sim** (highlight) |
| On-Premise | Enterprise | Não |

**CTA por plano**: Solicitar POC / Deploy via GCP / Agendar Arquitetura

---

## cta-section.tsx

**Export**: `CtaSection`
**ID âncora**: nenhum

Seção de conversão final. Copy de impacto + CTA principal "Solicitar POC".

---

## footer-section.tsx

**Export**: `FooterSection`
**ID âncora**: nenhum
**Fundo**: `bg-black`

**Imagem panorâmica**: bioluminescent landscape (Vercel Blob)
**Colunas de links**:
- Infraestrutura: Protocolo Veritas, Arquitetura ATI, REX Guard, Ecossistema
- Recursos: Whitepaper Técnico, Documentação, GCP Marketplace, Status
- Conformidade: CMN 5.274/2025, LGPD, GDPR, SOC 2 / ISO 27001
- Legal: Privacidade, Termos, Segurança

**Social**: Twitter, GitHub, LinkedIn (links placeholder `#`)
**Copyright**: `© 2025 FoundLab Tecnologia. Todos os direitos reservados.`

---

## Adicionando Nova Seção

Para adicionar uma nova seção ao site:

1. Criar `components/landing/nova-section.tsx`
2. Seguir padrão (ver SKILL.md)
3. Em `app/page.tsx`, importar e inserir na posição correta
4. Se for seção principal com âncora, adicionar link em `navigation.tsx`
5. Escolher ID âncora em inglês-kebab: `id="nova-section"`  