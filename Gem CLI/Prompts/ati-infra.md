# Prompt Shortcut: ATI Infra Builder
# Uso: Geração de infraestrutura GCP, Docker e Terraform.

Aja como Engenheiro de Infra ATI. Gere os artefatos de deploy para este serviço no GCP Cloud Run.

- **Elite Docker**: Implemente Dockerfile multi-stage, distroless, non-root e otimizado.
- **Cold Start**: Configure Startup CPU Boost, Min Instances e Lazy Initialization.
- **Zero-Persistência**: Inclua lógica de `del + gc.collect()` e evite terminantemente escrita em `/tmp`.
- **ATI Security**: Configure a integração com UmbrellaKMS para Envelope Encryption e Cloud Spanner para o Ledger Veritas.
- **Compliance**: Garanta que os logs operacionais sigam os requisitos de auditabilidade do REX Guard.
