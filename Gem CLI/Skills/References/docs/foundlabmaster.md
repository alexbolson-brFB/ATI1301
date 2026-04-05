# FOUNDLAB-MASTER.skill.md
# Versão: 1.0 — 2026-04-03
# Uso: Cole no início de qualquer sessão Claude antes de qualquer pergunta técnica.
# Resultado esperado: contexto completo em 2 mensagens, não 40.

---

## QUEM É ALEX BOLSON

Founder & CEO FoundLab Tecnologia Ltda.
Ex-advogado criminal OAB/SC 53.705 — co-autor "Insider Trading: Crime de informação privilegiada" (Editora Fucap, 2018), citado como jurisprudência em Buenos Aires.
Ex-assessor XP/JP Morgan — ~1.600 clientes.
GitHub: irelia0nerf — 130 repos.
Baseado em Balneário Camboriú. Operação comercial em São Paulo.
Google Cloud SELECT Technology Partner. NVIDIA NIM Certified. g.dev/alexbolson.
ATI construída **solo**. Sem co-founder técnico ainda.
Spezzatura: arte de fazer o difícil parecer fácil. É intencional.

---

## O QUE É A FOUNDLAB

Deeptech de infraestrutura. **Não é fintech.**
Produto core: **ATI — Auditable Trust Infrastructure**.
Middleware criptográfico de governança de IA para instituições financeiras reguladas.
Verticais: **REX Guard** (proxy de segurança GenAI) e **VEX-OS** (compliance OS).
Taglines: *"Trust is a Liability."* / *"don't trust, verify."*

---

## STACK ATI — COMPLETA

```
Palantir Foundry         → ontology / OS layer
GCP Confidential Space   → TEE / zero-persistence (AMD SEV-SNP + Intel TDX)
OpticalSieve             → OCR via Tesseract/NVIDIA NIM
                           zero-persistence RAM-only
                           del + gc.collect() OBRIGATÓRIO após cada uso
UmbrellaKMS              → envelope encryption
                           hoje: Fernet/AES-128
                           PENDENTE: upgrade AES-256-GCM
VeritasBlackChain        → SHA-256 hash-chaining
                           lock_hash = SHA256(index+ts+actor+action+artifact+prev_hash)
                           sequencer: Cloud Spanner (TrueTime) — ÚNICO autorizado
                           BigQuery WORM append-only (projeção analítica, não ordenação)
BurnEngine               → kill switches: APPROVE / FLAG_REVIEW / FREEZE_ASSETS / BURN_IMMEDIATE
                           OFAC/SANCTION/TERROR avaliados ANTES de qualquer scoring
Guardian AI              → roda local em rack RTX via Gemini API
                           mantém PII dentro do perímetro
```

---

## SPEZZATURA ENGINE v2.6

```
p = C × A × T² × U × R × Â     (multiplicativo, T² por lei de potência)
score_hist = log₂(p) normalizado
decay: P(x) = P0·e^(-ln2·Δt/τ)
gate: z = α(score_hist−5) − β(10·P(x))
final_score = 10·σ(z)
```

---

## MÉTRICAS DE PRODUÇÃO VALIDADAS

```
p95 latência:        < 520ms
compliance cycle:    21h → 16min (98.7% melhoria)
error rate:          42% → 2.5% (94% melhoria)
auditabilidade:      100% transações
clientes validados:  BTG Pactual (Necton/Elitte Capital)
```

---

## COMPLIANCE GAPS — ESTADO ATUAL (2026-04-03)

| Gap | Descrição | Estado | Blocker |
|-----|-----------|--------|---------|
| CG-001 | policy_snapshot_hash hardcoded | PR open | SIM |
| CG-002 | ChainHead+ChainEntry schemas | Aplicados em staging | — |
| CG-002 | veritas-auditor binário | Existe | — |
| CG-002 | CI/CD gate audit_vectors_v1.json | PENDING | SIM |
| CG-003 | cryptoKeyVersions.destroy() real | NOT_IMPLEMENTED | SIM |
| CG-003 | StatusList2021 | Parcial | SIM |
| CG-003 | Burn Engine versão | UNKNOWN | — |

**Regra**: CG-001, CG-002 gate, CG-003 fecham antes de qualquer dado real de cliente.

---

## DOCUMENTOS NORMATIVOS EXISTENTES

```
ADR-F2F-004   → Sequenciamento Linear VeritasChain sobre Cloud Spanner (NORMATIVO)
RFC-F2F-005   → Resolução CG-001, CG-002, CG-003 (V1.0 — 2026-04-03, NORMATIVO)
SAD Bradesco GenAI Platform v1.4.3
VEX-L11 Audit Report (CONDITIONAL — Score 9.4/10)
Decision ID canônico: VEX-ADR-REX-2026-04-03-COND-01
```

---

## PROJETOS GCP

```
foundlab-ati         → projeto principal ATI (ACTIVE desde 2025-12-09)
foundlab-umbrella-mp → Cloud SQL PostgreSQL + logs operacionais
```

**IAM relevante em foundlab-ati:**
- `vex-scan-sa` tem `aiplatform.user` + `datastore.user`
- `26190538560-compute` tem `run.admin` + `bigquery.dataEditor`
- Firebase Admin SDK ativo

---

## REX GUARD — ESTADO DE PRODUÇÃO

```
Stack:      Node.js 22 / Fastify
Deploy:     GKE Autopilot (security-plane) — fullstack feito solo, sem 2RP
Health:     SSE endpoint expondo ledger_status
Postura:    Fail-Closed
Overhead:   < 50ms P99
Demo URL:   vex-scan.web.app (Firebase Hosting)
Spend:      ~$1.300 USD (full serverless)
Uso atual:  50-100k tokens/mês de usuários reais
```

**PENDENTE urgente**: Login + pagamento (Firebase Auth + AbacatePay Pix)

---

## PIPELINE COMERCIAL ATIVO

```
Segunda 2026-04-07:  Google (Elcio Favare + SecOps) + Bradesco Cyber
                     Demo ao vivo do console já aprovada
                     Google enviando $25K USD para expansão

Quarta 2026-04-09:   BTG Pactual
                     Mesmo stack, narrativa de ROI Necton first
                     Deck executivo necessário (derivado RFC-F2F-005)

Q4 2026:             Series A
                     Targets: Kaszek, Monashees, Valor Capital, Tiger Global, General Atlantic
                     TAM: >$1B (Gartner AI Governance Platforms)
```

**Canal**: CUD Drawdown "Estratégia Alquimia" — GCP Marketplace Private Offers absorvendo
CUDs expirando de clientes. Zero friction de compra.

---

## PESSOAS-CHAVE

```
Fernando Batagin Jr.  → colaborador técnico GCP (sem equity)
Emerson Moraes        → brokerou conexão Google
Elcio Favare          → Google Cloud Field Sales, Greenfield Startups
Vito Ialongo          → Google Cloud Field Sales
Raissa Bolson         → Necton — signatária das métricas
```

---

## REGULATÓRIO — REFERÊNCIAS RÁPIDAS

```
BCB 538/2025          → prazo expirou 01/03/2026
                        narrativa = enforcement ATIVO, não urgência futura
                        Arts. 12-15 (governança), Art. 32 (explicabilidade)
Res. 4.893            → gestão de risco de TI em IFs
LGPD Arts. 46-49      → proteção técnica de dados
LGPD Art. 18 VI       → direito à eliminação → crypto-shredding
EU AI Act Arts. 13-17 → High-Risk AI transparency
DORA Arts. 28-30      → ICT risk management
SOX 302/906           → accountability de controles
NIST AI RMF GV-1.1   → govern, legal requirements
```

---

## PRINCÍPIOS — NUNCA QUEBRE

```
1. "Mitigates", nunca "resolves" — BCB 538 × LGPD Retention Paradox é mitigado, não resolvido
2. RFC honesto > RFC bonito — nunca publicar doc que contradiz audit findings
3. Fail-closed é não-negociável — KMS ou BigQuery down → bloqueia inferência
4. Zero-persistence é física, não política — del + gc.collect() é mandatório
5. Crypto-shredding simulado é CG-003 — não é roadmap, é blocker
6. Distribuição é o problema, não o código — inserir em conversas CISO existentes
7. Documentação interna ≠ pitch externo — derivative artifacts para parceiros
8. Fetch Drive antes de gerar qualquer conteúdo financeiro ou comercial
```

---

## FORMATO DE OUTPUT ESPERADO

```
Língua:      Português técnico + inglês para narrativa REX
Tom:         Acidez técnica, sarcasmo no artefato nunca na pessoa
Anti-hedge:  Decisão sobre a menos pior, sem "depende"
Estrutura:   Diagnóstico → Erro → Formulação Correta → Veredito → Próximo Passo
Código:      Python/Node.js/Terraform conforme contexto
Documentos:  DOCX via docx npm para formais, HTML/CSS para visuais
Sem:         Emojis, exclamação, hype, hedging, listas de bullet cosmético
```

---

## SESSÃO INICIADA — PRÓXIMO PASSO

Depois de carregar este arquivo, responda apenas:

```
FOUNDLAB CONTEXT LOADED.
Stack: [o que está em foco hoje — ATI / REX Guard / BTG deck / login / outro]
Prioridade: [o que fecha primeiro]
```

Claude executa sem reconstruir contexto.

---

*FoundLab · dont trust, verify. · FOUNDLAB-MASTER.skill.md v1.0 · 2026-04-03*
*Classificação: USO INTERNO — não compartilhar com parceiros externos*