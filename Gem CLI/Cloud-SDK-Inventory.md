# Cloud SDK & API Inventory — FoundLab ATI (v1.0)
# Data: 2026-04-04
# Status: CONFIDENTIAL — INTERNAL USE ONLY

Este documento mapeia a infraestrutura de nuvem, APIs e SDKs ativos no ecossistema FoundLab (ATI/REX Guard).

---

## 1. Projetos de Nuvem (GCP)

| Projeto ID | Nome Amigável | Função Principal |
|:---|:---|:---|
| `foundlab-ati` | **FoundLab ATI Core** | Produção, GKE, Spanner, BigQuery, KMS, AI Platform. |
| `foundlab-umbrella-mp` | **Umbrella Metadata** | Cloud SQL PostgreSQL, Logs operacionais e metadados. |

---

## 2. Core Cloud APIs (GCP Services)

APIs habilitadas e integradas ao REX Guard e VeritasChain:

*   **`spanner.googleapis.com`** (Cloud Spanner): 
    *   *Uso*: Sequenciador oficial do **VeritasChain** via TrueTime. 
    *   *SDK*: `@google-cloud/spanner` (Node.js).
*   **`bigquery.googleapis.com`** (BigQuery): 
    *   *Uso*: Ledger WORM (Write-Once-Read-Many) para auditoria imutável.
    *   *SDK*: `@google-cloud/bigquery`.
*   **`cloudkms.googleapis.com`** (Cloud KMS): 
    *   *Uso*: Engine do **UmbrellaKMS** para Envelope Encryption (Fernet/AES).
    *   *SDK*: `@google-cloud/kms`.
*   **`aiplatform.googleapis.com`** (Vertex AI): 
    *   *Uso*: Orquestração de modelos para o **Guardian AI**.
*   **`run.googleapis.com`** (Cloud Run): 
    *   *Uso*: Deploy de microserviços stateless e APIs de escala automática.
*   **`confidentialcomputing.googleapis.com`** (Confidential Space): 
    *   *Uso*: Isolamento de processamento em enclaves TEE (AMD SEV-SNP).
*   **`secretmanager.googleapis.com`** (Secret Manager): 
    *   *Uso*: Gestão de credenciais de infraestrutura e chaves de API.

---

## 3. SDKs de Desenvolvimento & Runtime

| Stack | Versão | Uso Principal |
|:---|:---|:---|
| **Node.js SDK** | `v22.x` | Runtime principal do REX Guard (Fastify). |
| **Python SDK** | `v3.12.x` | OpticalSieve, NVIDIA NIM e processamento de dados. |
| **Firebase Admin SDK** | `Latest` | Autenticação, Hosting e Analytics. |
| **Gemini API SDK** | `v1.0` | Processamento GenAI no perímetro (Guardian AI). |
| **NVIDIA NIM** | `Certified` | Inferência otimizada em hardware local (Rack RTX). |

---

## 4. Integrações de Terceiros & Fintech

*   **AbacatePay API**: *EM INTEGRAÇÃO*. Gateway de pagamentos via Pix.
*   **Palantir Foundry API**: Camada de Ontologia e governança de dados em escala.
*   **OFAC/Sanction APIs**: Triagem de conformidade em tempo real integrada ao **BurnEngine**.
*   **AbacatePay SDK**: *PENDENTE*. Para automação de checkout no website.

---

## 5. IAM & Identidades de Serviço (Service Accounts)

Contas de serviço críticas com permissões específicas:

*   **`vex-scan-sa`**: 
    *   *Roles*: `aiplatform.user`, `datastore.user`.
*   **`26190538560-compute@developer.gserviceaccount.com`**: 
    *   *Roles*: `run.admin`, `bigquery.dataEditor`, `storage.objectViewer`.

---

## 6. Frontend Stack (Website)

*   **Framework**: Next.js 15 (App Router).
*   **Styling**: Tailwind CSS v4 + Vanilla CSS (OKLCH).
*   **SDKs Client-side**:
    *   `@vercel/analytics/next`: Métricas de conversão.
    *   `lucide-react`: Iconografia.
    *   `shadcn/ui`: Componentes baseados em Radix.

---

## 7. Compliance & Auditabilidade

Todas as chamadas de API devem ser registradas no **VeritasChain** seguindo o formato:
`lock_hash = SHA256(index + ts + actor + action + artifact + prev_hash)`

---
*FoundLab · dont trust, verify. · Cloud SDK Inventory v1.0 · 2026-04-04*
