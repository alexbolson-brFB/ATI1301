# Cloud Pattern: GCP Cloud Run (FoundLab Standard)

## Cloud Run Service Pattern
Web services conteinerizados para workloads stateless.

### Dockerfile de Elite (Multi-stage)
```dockerfile
FROM node:22-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM gcr.io/distroless/nodejs22-debian12
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
USER nonroot
CMD ["src/index.js"]
```

### Otimização de Cold Start
1. **Startup CPU Boost**: Habilitar via gcloud/Terraform.
2. **Min Instances**: Manter `min-instances: 1` para serviços críticos.
3. **Lazy Init**: Carregar dependências pesadas (BigQuery, KMS) apenas sob demanda.
4. **Memory/CPU**: Ajustar proporção (2GB RAM : 1 vCPU) para melhorar boot time.

## Anti-Patterns
- ❌ **Escrever em /tmp**: É filesystem em RAM; consome cota de memória e causa OOM.
- ❌ **Tarefas de Background Longas**: Cloud Run throttla CPU após o retorno do HTTP.
- ❌ **Concurrency=1 com CPU-bound**: Causa fila e timeout; usar Concurrency alta para I/O-bound.

## Sharp Edges
- **SIGTERM**: Implementar graceful shutdown (tempo máximo 10s).
- **Graceful Execution**: Usar `execution-environment: gen2` para suporte a Network File Systems.
