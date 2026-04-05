# ADR-F2F-004: Sequenciamento Linear do VeritasChain sobre Cloud Spanner

**Estado:** Normativo (Bloqueante para Produção)  
**Versão do Esquema:** V1  
**Versão do Documento:** 2.0 — Revisão Normativa Final  
**Escopo:** F2F-RAaT v3.2+  
**Data de Emissão:** 2026-04-03  
**Autor Técnico:** FoundLab — Arquitetura de Sistemas Distribuídos

---

> **Nota de Revisão v2.0**
>
> Esta versão fecha os seguintes Critical Gaps identificados na revisão normativa pré-ratificação:
>
> | ID | Descrição | Seção Afetada | Status |
> |:---|:---|:---|:---|
> | CG-001 | Divergência entre fórmula de replay (§8.3) e contrato canônico de hash (§9.1/9.2) | §8.3, §9.1 | ✅ Fechado |
> | CG-002 | `GENESIS_HASH` referenciado como "constante normativa" sem valor definido | §8.3, §9 (novo §9.0) | ✅ Fechado |
> | CG-003 | Schema de `audit_vectors_v1.json` não especificado; CI/CD gate inimplementável | §9.7 | ✅ Fechado |
>
> Implementações baseadas em versões anteriores a esta devem ser revalidadas contra as seções §8.3, §9.0, §9.2 e §9.7.

---

## 1. Diagnóstico e Risco Epistemológico

O modelo anterior baseado em Redis/memória como mecanismo de ordenação incorre em uma falha estrutural: delega linearidade a um sistema que não fornece garantias formais de consistência externa.

Sob partições de rede, failover ou split-brain, múltiplos nós podem divergir no estado do contador lógico, gerando bifurcação de ledger. Este comportamento não é um bug eventual, mas uma consequência direta da ausência de um relógio global consistente e de um mecanismo transacional distribuído com ordenação verificável.

A baixa latência observada nesses sistemas cria uma ilusão operacional: velocidade substituindo corretude. A consequência é a perda de linearidade, que é um requisito físico para qualquer cadeia auditável.

Adicionalmente, o acoplamento entre a ordenação transacional e a escrita no armazenamento analítico (BigQuery) constitui um antipadrão crítico. Em ambientes como Cloud Run, requisições podem retornar erro 504 por timeout enquanto o processamento interno ainda prossegue. Isso introduz dois vetores:

- **Falso negativo:** a transação é confirmada no backend, mas o cliente assume falha e reexecuta.
- **Falso positivo:** a operação é parcialmente executada sem confirmação de commit, gerando duplicidade.

Este acoplamento viola o princípio de atomicidade observável e compromete a integridade do ledger.

---

## 2. A Formulação Correta (Spanner como Autoridade)

A ordenação é delegada ao Google Cloud Spanner, cuja semântica de consistência externa (linearizability) é fundamentada na API TrueTime.

TrueTime fornece limites temporais superiores e inferiores garantidos fisicamente, permitindo que commits sejam ordenados de forma globalmente consistente. A linearidade deixa de ser uma suposição de software e passa a ser uma propriedade derivada de sincronização temporal controlada.

O Spanner é, portanto, a única autoridade de ordenação aceitável.

A arquitetura adota o padrão Transactional Outbox:

- **Caminho crítico:** Spanner (ordenação, estado, invariantes)
- **Caminho assíncrono:** BigQuery e Pub/Sub (ancoragem analítica)

Nenhuma operação analítica participa da transação de ordenação.

---

## 3. Structuration do Estado

### 3.1 ChainHead

```sql
CREATE TABLE ChainHead (
  chain_id     STRING(64)  NOT NULL,
  current_seq  INT64       NOT NULL,
  current_hash BYTES(32)   NOT NULL,
  version      INT64       NOT NULL,
  updated_at   TIMESTAMP   NOT NULL OPTIONS (allow_commit_timestamp=true),
) PRIMARY KEY (chain_id);
```

**Função:** ponteiro serializador único por cadeia. Toda mutação disputa esta linha.

---

### 3.2 ChainEntry

```sql
CREATE TABLE ChainEntry (
  chain_id       STRING(64) NOT NULL,
  seq_no         INT64      NOT NULL,
  decision_id    STRING(64) NOT NULL,
  prev_hash      BYTES(32)  NOT NULL,
  curr_hash      BYTES(32)  NOT NULL,
  payload_digest BYTES(32)  NOT NULL,
  alg_id         STRING(64) NOT NULL,
  schema_version STRING(16) NOT NULL,
  anchor_status  STRING(16) NOT NULL,
  commit_ts      TIMESTAMP  NOT NULL OPTIONS (allow_commit_timestamp=true),
) PRIMARY KEY (chain_id, seq_no),
  UNIQUE (decision_id);
```

**Função:** ledger append-only.

**Invariantes:**

- `seq_no = previous_seq + 1`
- `prev_hash` referencia o `curr_hash` do registro anterior
- `decision_id` globalmente único (garantido por índice UNIQUE)

---

### 3.3 AnchorOutbox

```sql
CREATE TABLE AnchorOutbox (
  event_id        STRING(64)  NOT NULL,
  chain_id        STRING(64)  NOT NULL,
  seq_no          INT64       NOT NULL,
  decision_id     STRING(64)  NOT NULL,
  payload_json    STRING(MAX) NOT NULL,
  attempts        INT64       NOT NULL,
  next_attempt_at TIMESTAMP   NOT NULL,
  status          STRING(16)  NOT NULL,
  created_at      TIMESTAMP   NOT NULL OPTIONS (allow_commit_timestamp=true),
  last_error      STRING(MAX),
) PRIMARY KEY (event_id);
```

**Função:** isolamento entre commit transacional e ancoragem externa.

---

## 4. Contrato de Execução e Concorrência

### Granularidade

Lock exclusivo por `chain_id`. Lock global é proibido.

---

### Janela de Transação

- **Alvo:** 20–50ms
- **Teto:** 150ms

A transação read-write contém exclusivamente:

- leitura do `ChainHead`
- verificação de idempotência via `decision_id`
- cálculo determinístico de hash (per §9)
- inserções/atualizações em `ChainEntry` e `ChainHead`

Qualquer I/O externo é proibido dentro da janela de transação.

---

### Manejo de Contenção

Abort/retry é comportamento esperado do Spanner sob contenção. Não constitui falha.

**Política normativa:**

- Tentativas máximas: 7
- Backoff exponencial com full jitter
- Base: 10ms | Teto: 500ms

Após esgotamento: retornar erro explícito, preservando idempotência via `decision_id`.

---

## 5. Ancoragem WORM (BigQuery)

BigQuery é estritamente uma projeção analítica passiva. Não participa da ordenação.

**Tabela:** `veritas_chain_ledger`

**Campos:** `chain_id`, `seq_no`, `decision_id`, `commit_ts_spanner`, `prev_hash`, `curr_hash`, `payload_digest`, `alg_id`, `schema_version`

**Particionamento:** `DATE(commit_ts_spanner)`

**Clustering:** `chain_id`, `decision_id`

A ingestão ocorre via pipeline assíncrono a partir do `AnchorOutbox`.

---

## 6. SLIs, SLOs e Invariantes de Operação

### SLIs

- `append_success_rate`
- `append_latency_p95`
- `spanner_abort_rate`
- `lock_wait_p95`
- `outbox_lag_seconds`
- `duplicate_decision_id_count`
- `sequence_gap_count`

### SLOs

| SLI | Threshold |
|:---|:---|
| `append_success_rate` | ≥ 99.95% |
| `append_latency_p95` | < 250ms |
| `append_latency_p99` | < 800ms |
| `outbox_lag_p95` | < 30s |

### Invariantes Não Negociáveis

| Invariante | Valor Aceitável |
|:---|:---|
| `sequence_gap_count` | = 0 |
| `duplicate_decision_id_count` | = 0 |

Qualquer violação implica estado inválido do sistema e aciona o protocolo de §8.6.

---

## 7. Veredito

A ordenação do VeritasChain é formalmente vinculada ao Cloud Spanner como autoridade única de linearização.

O modelo elimina dependências de caches, reduz superfície de inconsistência e separa completamente o plano transacional do plano analítico.

A integridade do ledger passa a ser função direta das propriedades físicas de sincronização temporal e transações distribuídas.

**Implementações divergentes desta especificação são consideradas inválidas sob critérios de auditabilidade institucional.**

---

## 8. Validation & Replay Engine (Proof-of-Consistency Layer)

### 8.1 Objetivo

Garantir que toda cadeia persistida no Spanner é reexecutável de forma determinística e produz exatamente o mesmo estado.

O mecanismo de replay não participa do processo de ordenação. Sua função é exclusivamente verificar a integridade do estado já comprometido.

---

### 8.2 Princípios

- O replay é **determinístico.**
- O replay é **puro** (sem efeitos colaterais).
- O replay **não influencia** o caminho de escrita.
- O replay opera exclusivamente sobre dados persistidos (`ChainEntry`).

---

### 8.3 Structuration do Replay

**[CG-001 FECHADO]** — *Versões anteriores desta seção definiam a iteração de replay com uma fórmula binária implícita (`H(prev_hash || payload_digest || metadata_normativa)`) incompatível com o Contrato de Hash Canônico definido em §9. A fórmula abaixo é a única especificação normativa válida. O `metadata_normativa` implícito da versão anterior é inteiramente capturado pelos campos explícitos do Canonical Payload V1 (§9.2).*

**Entrada:** Stream ordenado por `(chain_id, seq_no)`

**Estado inicial:** `GENESIS_HASH` — ver §9.0 para o valor normativo.

**Iteração normativa:**

```text
assert entry.seq_no == previous.seq_no + 1

canonical_payload = build_canonical_payload_v1(
    chain_id       = entry.chain_id,
    seq_no         = entry.seq_no,
    decision_id    = entry.decision_id,
    prev_hash      = hex_lowercase(previous.curr_hash),
    payload_digest = hex_lowercase(entry.payload_digest),
    alg_id         = entry.alg_id,
    schema_version = entry.schema_version
)

recomputed_hash = SHA-256(UTF-8_NFC(canonical_payload))

assert recomputed_hash == entry.curr_hash
```

A função `build_canonical_payload_v1` é definida exatamente em §9.2. Qualquer desvio de implementação constitui violação desta especificação.

---

### 8.4 Invariantes de Validação

1. **Continuidade** — `seq_no` não apresenta lacunas (`sequence_gap_count = 0`)
2. **Integridade** — `prev_hash` referencia exatamente o `curr_hash` do registro anterior
3. **Determinismo** — a recomputação do hash pelo `build_canonical_payload_v1` produz exatamente o valor persistido
4. **Idempotência** — execuções repetidas do replay sobre os mesmos dados produzem o mesmo resultado

---

### 8.5 Modos de Execução

**Replay Contínuo:** Processamento incremental near real-time. Detecção imediata de inconsistências.

**Replay Completo:** Reprocessamento integral da cadeia a partir de `seq_no = 0` e `GENESIS_HASH`. Utilizado para auditoria regulatória e investigação forense.

---

### 8.6 Tratamento de Violação

Qualquer violação implica estado inválido do sistema:

```text
SYSTEM_STATE = INVALID
```

**Ações obrigatórias (nesta ordem):**

1. Congelar escrita na `chain_id` afetada
2. Emitir alerta crítico via SIEM (Cloud Chronicle)
3. Persistir snapshot forense imutável com `(chain_id, seq_no, recomputed_hash, observed_hash, violation_type)`
4. Iniciar replay completo automático para delimitação do perímetro de contaminação

**Correção automática silenciosa é proibida.**

---

### 8.7 SLIs e SLOs Adicionais

| SLI | Threshold |
|:---|:---|
| `replay_consistency_rate` | = 100% |
| `chain_integrity_violation_count` | = 0 |

Qualquer violação implica falha sistêmica confirmada.

---

## 9. Contrato de Hash Canônico e Verificação Automatizada (Normativo)

### 9.0 Constante de Gênese

**[CG-002 FECHADO]** — *Versões anteriores desta especificação referenciavam `GENESIS_HASH (constante normativa)` sem definir seu valor. A ausência desse valor impede que implementações independentes do replay engine concordem sobre o estado inicial da cadeia, tornando a auditabilidade cruzada impossível.*

A constante `GENESIS_HASH` é definida como o digest SHA-256 da string de inicialização canônica da cadeia, codificada em UTF-8 sem BOM:

```text
GENESIS_SEED_STRING = "VERITAS_CHAIN_GENESIS_V1"

GENESIS_HASH = SHA-256(UTF-8(GENESIS_SEED_STRING))
             = 9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5
```

**Regras de uso:**

- Para `seq_no = 0` (primeiro entry da cadeia), `prev_hash` MUST ser `GENESIS_HASH`.
- Qualquer implementação que inicialize o replay com valor diferente produz resultado inválido por definição.
- `GENESIS_HASH` é imutável. Cadeias que necessitem de re-inicialização são cadeias logicamente distintas com novo `chain_id`.

**Verificação de referência (cross-platform):**

```bash
# Unix/Linux/macOS
echo -n "VERITAS_CHAIN_GENESIS_V1" | sha256sum
# Saída esperada:
# 9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5

# Python 3
import hashlib
hashlib.sha256(b"VERITAS_CHAIN_GENESIS_V1").hexdigest()
# Saída esperada:
# '9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5'
```

Qualquer implementação que não produza exatamente este valor está incorreta.

---

### 9.1 Princípio

O valor `curr_hash` é função de um **contrato de serialização canônica versionado** e de uma função criptográfica fixa. A validade do ledger depende da eliminação de qualquer ambiguidade representacional.

```text
curr_hash = SHA-256(UTF-8(CANONICAL_PAYLOAD_V1))
```

O algoritmo de hash (SHA-256) é fixo. A variabilidade é proibida no payload. O resultado é armazenado como `BYTES(32)` no Spanner e como hex lowercase (64 chars) no canonical payload.

---

### 9.2 Canonical Payload (V1)

**Identificador:** `CANONICAL_PAYLOAD_VERSION = V1`

**Composição estrita** (delimitador `|`, sem espaços, sem quebras de linha):

```text
Payload = V1|{chain_id}|{seq_no}|{decision_id}|{prev_hash}|{payload_digest}|{alg_id}|{schema_version}
```

**Exemplo concreto** (seq_no = 0, primeira entrada de uma cadeia):

```text
V1|chain-abc-123|0|decision-uuid-001|9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5|deadbeef...32bytes_hex|SHA256_HMAC_V1|V1
```

Qualquer alteração na cardinalidade, ordem ou formatação implica novo `schema_version` e nova cadeia lógica.

---

### 9.3 Primitivas de Serialização (Regras Obrigatórias)

| Regra | Especificação |
|:---|:---|
| **Encoding** | UTF-8, normalização Unicode NFC obrigatória |
| **Proibido** | BOM, caracteres invisíveis, whitespace implícito, `\r`, `\n`, `\t` |
| **Delimitador** | pipe (`\|`) único; contagem de campos MUST ser exata (8 campos) |
| `prev_hash`, `payload_digest` | hex lowercase, exatamente 64 chars |
| `chain_id`, `decision_id`, `alg_id` | UTF-8 validado, sem `\|` ou caracteres de controle |
| `seq_no` | base-10, sem zeros à esquerda (`0` é válido; `00`, `007` são inválidos) |
| `commit_ts` | ISO-8601 UTC com microssegundos fixos e sufixo `Z` — **não integra o canonical payload**, apenas `ChainEntry` |

`commit_ts` MUST derivar do `commit_ts` do Spanner. Timestamps de aplicação são proibidos em qualquer campo que exija ordenação verificável.

---

### 9.4 Invariantes do Payload

- Ordem de campos é invariável.
- Representação textual é invariável (sem normalização alternativa).
- Versão do payload (`V1`) é prefixo obrigatório.

Violação implica mudança de `schema_version` e invalidação de replay cruzado entre implementações.

---

### 9.5 Ferramental de Verificação (veritas-auditor)

O utilitário `veritas-auditor` é a implementação de referência do contrato de verdade do sistema.

**Propriedades:**

- Execução determinística (sem clock, sem RNG, sem timezone local)
- Execução offline (apenas dados do BigQuery — `veritas_chain_ledger`)
- Read-only (sem efeitos colaterais)

**Comando:**

```bash
veritas-auditor verify-chain \
  --chain-id <STRING> \
  --start-seq <INT> \
  --end-seq <INT>
```

**Contrato de execução:**

1. Ingestão ordenada por `seq_no ASC`
2. Para `seq_no = 0`: valida que `entry.prev_hash == GENESIS_HASH` (§9.0)
3. Validação de continuidade: `seq_no[n] == seq_no[n-1] + 1`
4. Validação de unicidade: `decision_id` não repete
5. Reforjamento do canonical payload via `build_canonical_payload_v1` (§9.2)
6. Cálculo de `SHA-256(UTF-8_NFC(canonical_payload))`
7. Verificação: `recomputed_hash == entry.curr_hash`
8. Validação de monotonicidade temporal: `commit_ts[n] >= commit_ts[n-1]`

---

### 9.6 Códigos de Saída

| Código | Significado |
|:---|:---|
| `0` (`EXIT_SUCCESS`) | Paridade total — nenhuma divergência detectada |
| `1` (`EXIT_FAILURE_DRIFT`) | Divergência detectada — ver relatório JSON |

**Modo detalhado:**

```bash
veritas-auditor verify-chain \
  --chain-id <STRING> \
  --start-seq <INT> \
  --end-seq <INT> \
  --report-json
```

**Saída JSON:**

```json
{
  "chain_id": "string",
  "genesis_hash": "9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5",
  "range": [0, 9999],
  "entries_checked": 10000,
  "status": "OK | DRIFT",
  "first_error_seq": 12345,
  "expected_hash": "string (hex 64 chars)",
  "observed_hash": "string (hex 64 chars)",
  "canonical_payload_reconstructed": "string (para debugging — omitido em modo silencioso)",
  "violation_type": "HASH_MISMATCH | GAP | DUPLICATE | SCHEMA_DRIFT | GENESIS_MISMATCH | MONOTONICITY_VIOLATION"
}
```

O campo `GENESIS_MISMATCH` é novo em v2.0 e detecta entradas com `seq_no = 0` cujo `prev_hash` diverge do `GENESIS_HASH` normativo.

---

### 9.7 CI/CD — Invariante de Build

**[CG-003 FECHADO]** — *Versões anteriores mandatavam a existência de `audit_vectors_v1.json` com ≥ 10.000 vetores mas não especificavam o schema desse arquivo, tornando o CI/CD gate inimplementável de forma determinística e portável.*

**Schema normativo de `audit_vectors_v1.json`:**

```json
{
  "$schema": "https://foundlab.io/schemas/audit-vectors/v1.json",
  "version": "1",
  "genesis_hash": "9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5",
  "vectors": [
    {
      "id": "vec-00001",
      "description": "string — propósito do caso de teste",
      "chain_id": "string",
      "entries": [
        {
          "seq_no": 0,
          "decision_id": "string",
          "prev_hash": "string (hex 64 chars — GENESIS_HASH para seq_no=0)",
          "payload_digest": "string (hex 64 chars)",
          "alg_id": "string",
          "schema_version": "string",
          "expected_curr_hash": "string (hex 64 chars — valor de referência pré-computado)",
          "expected_canonical_payload": "string — payload canônico UTF-8 que gerou o hash acima"
        }
      ],
      "expected_result": "OK | DRIFT",
      "expected_violation_type": "null | HASH_MISMATCH | GAP | DUPLICATE | SCHEMA_DRIFT | GENESIS_MISMATCH | MONOTONICITY_VIOLATION",
      "expected_first_error_seq": "null | integer"
    }
  ]
}
```

**Categorias mínimas de cobertura dos vetores (distribuição normativa):**

| Categoria | Mínimo de Vetores | Descrição |
|:---|:---|:---|
| `VALID_CHAIN` | 3.000 | Cadeias íntegras de tamanhos variados (1 a 1.000 entries) |
| `GENESIS_VALID` | 500 | Entradas `seq_no=0` com `prev_hash == GENESIS_HASH` correto |
| `GENESIS_MISMATCH` | 500 | Entradas `seq_no=0` com `prev_hash` incorreto — MUST resultar em DRIFT |
| `HASH_MISMATCH` | 2.000 | Cadeias com `curr_hash` corrompido em posição variável |
| `GAP` | 1.000 | Cadeias com `seq_no` não contínuo |
| `DUPLICATE` | 1.000 | Cadeias com `decision_id` repetido |
| `SCHEMA_DRIFT` | 1.000 | Payloads com campos em ordem errada, BOM, whitespace ou separador inválido |
| `MONOTONICITY_VIOLATION` | 500 | Cadeias com `commit_ts` regressivo |
| `CROSS_PLATFORM` | 500 | Vetores com caracteres Unicode multi-byte em `chain_id`/`decision_id` (NFC obrigatório) |

**Total mínimo:** 10.000 vetores (≥ 10.500 recomendado para margem de cobertura).

**Geração dos vetores:** Os `expected_curr_hash` e `expected_canonical_payload` MUST ser pré-computados offline pela implementação de referência em ambiente controlado. Vetores gerados em runtime por ferramental não auditado são inválidos para uso em CI/CD.

**Pipeline de CI/CD:**

```yaml
# Extrato normativo do pipeline
steps:
  - name: build-cross-platform
    targets: [x86_64-linux, aarch64-linux, x86_64-darwin, aarch64-darwin]
    
  - name: audit-vector-validation
    command: |
      veritas-auditor batch-verify \
        --vectors audit_vectors_v1.json \
        --genesis-hash 9be0d027a7d88d1345b12d1e94c28eefd2ea28b52c5cf493a08c6528ebe767f5
    on_failure: SIGABRT  # build FAIL — sem exceções
    
  - name: vector-count-gate
    assert: "jq '.vectors | length' audit_vectors_v1.json >= 10000"
    on_failure: SIGABRT
```

Divergência detectada em qualquer vetor → `SIGABRT` → build FAIL. Não há exceções nem suppressão.

---

### 9.8 Veredito

O contrato de hash e o ferramental de verificação convertem a confiança operacional em prova determinística reexecutável. Os três Critical Gaps desta seção — divergência de fórmula (CG-001), constante de gênese indefinida (CG-002), e schema de vetores ausente (CG-003) — foram fechados nesta revisão.

**A divergência entre auditor e ledger implica violação do Deterministic-IO e invalida o estado do sistema. Esta afirmação é agora inteiramente verificável de forma automatizada e portável.**

---

## Apêndice A — Matriz de Rastreabilidade de Alterações (v1.x → v2.0)

| Seção | Alteração | Tipo | CG Associado |
|:---|:---|:---|:---|
| §8.3 | Substituição da fórmula binária implícita pelo `build_canonical_payload_v1` de §9.2 | Normativa | CG-001 |
| §9.0 (nova) | Definição de `GENESIS_HASH` com valor hexadecimal fixo e comandos de verificação cross-platform | Normativa | CG-002 |
| §9.6 | Adição de `violation_type: GENESIS_MISMATCH` e campo `genesis_hash` no JSON de saída | Normativa | CG-002 |
| §9.7 | Especificação completa do schema JSON de `audit_vectors_v1.json` com categorias de cobertura e extrato de pipeline | Normativa | CG-003 |
| §6 | Consolidação de SLIs/SLOs em tabela única para legibilidade | Editorial | — |
| §9.3 | Adição de contagem explícita de campos (8) e restrição de `\|` em identificadores | Clareza normativa | CG-001 |

---

## Apêndice B — Implementações Inválidas (Lista Normativa)

As seguintes práticas de implementação são explicitamente proibidas por esta especificação:

1. Uso de `commit_ts` de aplicação no lugar do `commit_ts` do Spanner para qualquer campo de ordenação.
2. Inicialização de replay com `prev_hash = bytes(32, 0)` ou qualquer valor diferente de `GENESIS_HASH`.
3. Cálculo de `curr_hash` por concatenação binária de campos em lugar do canonical payload UTF-8.
4. Correção automática silenciosa de divergências detectadas pelo replay engine.
5. Execução do `veritas-auditor` com acesso de escrita ao datastore auditado.
6. Geração de `audit_vectors_v1.json` em runtime durante o pipeline de CI/CD.
7. Supressão de `SIGABRT` no pipeline de CI/CD mediante flags de ambiente ou configuração de build.

---

*Este documento é normativo e bloqueante para produção. Implementações divergentes são inválidas sob critérios de auditabilidade institucional. Revisões requerem aprovação formal do Comitê de Arquitetura FoundLab com atualização de versão e registro no controle de alterações.*