# FoundLab · Auditable Trust Infrastructure (ATI)

> *"Store Nothing. Prove Everything."*

Repositório oficial do website e gateway de infraestrutura da **FoundLab**, a deeptech que arquitetou a primeira Camada de Confiança Programável (*Programmable Trust Layer*) para instituições financeiras Tier-1.

A FoundLab resolve o **Paradoxo da Retenção** aplicando o princípio de Zero-Persistência criptograficamente atestado em hardware.

---

## 🛑 Dogma da Arquitetura
Este front-end não é apenas uma landing page comercial; é o espelho estrito da engenharia FoundLab. 
*   **Zero Hype:** Substituímos marketing por provas matemáticas.
*   **Zero Confiança Implícita:** *Trust is a liability.* Adotamos criptografia de envelope, TEEs (Trusted Execution Environments) e deleção forçada em RAM.
*   **Spezzatura:** Código que faz o complexo parecer trivial. Elegância técnica com minimalismo de performance.

## ⚙️ Stack Tecnológica

*   **Framework:** Next.js 15 (App Router, Turbopack)
*   **Linguagem:** TypeScript Strict Mode
*   **Styling:** Tailwind CSS v4 + shadcn/ui + CSS Vanilla OKLCH
*   **Tipografia:** Instrument Sans (UI), Instrument Serif (Display), JetBrains Mono (Data/Código)
*   **Internacionalização (i18n):** `next-intl` (Inglês e Português)
*   **Deploy:** Vercel (Edge Network)

## 🔐 Pilares Tecnológicos da FoundLab (ATI)

O website explica a aplicação de 4 fundamentos:

1.  **Confidential Space (TEE / SEV-SNP):** Isolamento silício-base via enclaves AMD. Nem a GCP possui acesso à memória durante a execução do `REX Guard`.
2.  **Veritas Protocol & DEO:** Geração de *Data Evidence Objects* com hash-chaining SHA-256 para registro contínuo em storage WORM.
3.  **Envelope Encryption & mTLS:** Rotação de chaves a cada requisição (via `UmbrellaKMS`). Identidades de máquina puramente efêmeras.
4.  **Zero-Persistência:** Protocolo `CG-003` engatilha *Crypto-Shredding* e forçamento de `del + gc.collect()`.

## 📜 Conformidade Regulatória (By Design)

Alinhamento irrestrito com exigências globais de dados e sigilo bancário:
*   **BACEN:** CMN 5.274/2025 e BCB 538/2025
*   **Privacidade:** LGPD Art. 18 / GDPR
*   **Certificações:** Conformidade nativa SOC 2 Tipo II, ISO 27001.

## 🛠️ Comandos de Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar ambiente de desenvolvimento
npm run dev

# Fazer o build de produção (turbopack acionado)
npm run build
```

---

**Nota Interna (ARES SRE):** Toda a estruturação visual segue o layout dark-mode nativo (Background `oklch(0.06 0.008 260)`). As anomalias no código devem ser analisadas contra vazamento estático (Secrets e API Keys) antes do deploy.

*FoundLab · 2026*
