# Brand Voice & Messaging — FoundLab

## Identidade

**Nome**: FoundLab Tecnologia Ltda.
**Tagline primária**: *Store Nothing. Prove Everything.*
**Categoria criada**: ATI — Auditable Trust Infrastructure
**Produto core**: REX Guard (motor de processamento) + Protocolo Veritas (protocolo de atestação)

## Posicionamento

FoundLab resolve o **Paradoxo da Retenção**: reguladores exigem prova de conformidade,
mas exigem também que dados sensíveis não sejam retidos. A FoundLab prova conformidade
sem jamais armazenar o dado original — via atestação criptográfica (DEO hash no ledger WORM).

## Tom de Voz

**É**: técnico, assertivo, conciso, com lastro arquitetural, sem eufemismos
**Não é**: corporativo vazio, cheio de buzzwords sem substância, marketeiro

### Exemplos de Tom

✅ **Correto**:
> "Dados sensíveis são processados exclusivamente em RAM isolada dentro de enclaves TEE. Nenhuma persistência em disco = nenhuma superfície de ataque para exfiltração."

✅ **Correto**:
> "Ao fim da sessão, as chaves são destruídas no KMS e a sessão expira. Impossível recuperar dados — conformidade simultânea com LGPD e CMN 5.274/2025."

❌ **Errado**:
> "Nossa plataforma inovadora oferece soluções de segurança de ponta para empresas que buscam conformidade regulatória."

❌ **Errado**:
> "Protegemos seus dados com tecnologia avançada e suporte dedicado."

## Glossário Interno (usar sempre estes termos)

| Termo | Significado | Notas |
|-------|-------------|-------|
| ATI | Auditable Trust Infrastructure | Categoria de produto criada pela FoundLab |
| REX Guard | Runtime Execution Guard | Produto/motor principal |
| Protocolo Veritas | Protocolo de atestação | Nome do protocolo de prova |
| DEO | Data Evidence Object | Hash criptográfico do dado processado |
| Zero-Persistência | Zero data persistence | Nunca com hífen no início: "arquitetura Zero-Persistência" |
| TEE | Trusted Execution Environment | AMD SEV-SNP especificamente |
| WORM | Write-Once-Read-Many | Tipo de ledger imutável (BigQuery) |
| Crypto-Shredding | Destruição de chave KMS | Mecanismo de apagamento |
| Doutrina da Caixa Preta | Blackbox doctrine | FoundLab nunca acessa código-fonte do cliente |
| mTLS | Mutual TLS | Protocolo de transporte |
| JIT | Just-in-Time | Identidades efêmeras de máquina |

## Conformidades — Como Referenciar

Sempre referenciar juntas quando possível:
- **CMN 5.274/2025** — Resolução do Banco Central (nunca só "CMN", sempre com o número)
- **LGPD** — Lei Geral de Proteção de Dados
- **GDPR** — para audiência internacional
- **SOC 2 / ISO 27001** — certificações técnicas
- **BACEN** — regulador (não "Banco Central" no copy curto)

## Mercado-Alvo

**Primário**: Bancos regulados pelo BACEN usando IA generativa
- Referências reais: Bradesco, BTG Pactual (clientes atuais)
- Tier: grandes bancos brasileiros (ativos > R$100B)

**Secundário**: Fintechs em crescimento que precisarão de conformidade CMN 5.274

**Canal de Go-to-Market**: GCP Marketplace (via CUDs — Committed Use Discounts)

## Números e Métricas de Destaque

Usar sempre que possível — são diferenciais quantitativos reais:
- `0` dados em disco
- `100%` auditabilidade criptográfica
- `<520ms` latência média de processamento
- `∞` direito ao apagamento (LGPD Art. 18)
- `99.99%` SLA garantido
- `4-8 semanas` para deploy via GCP Marketplace

## Estrutura de Headlines

Padrão que funciona bem:
1. **Verbo imperativo técnico** + **objeto** (ex: "Processe. Prove. Apague.")
2. **Paradoxo resolvido** (ex: "Zero dados retidos. 100% conformidade provada.")
3. **Diferencial técnico** (ex: "Seu regulador exige prova. Não o dado.")

## Calls to Action

| CTA | Contexto |
|-----|----------|
| "Solicitar POC" | Entrada de funil, exploratório |
| "Deploy via GCP" | Pronto para produção |
| "Agendar Arquitetura" | Enterprise/On-Premise |
| "Falar com Engenharia" | Técnico avançado |
| "Ver Whitepaper" | Pesquisa/due diligence |

## Idioma

O site é **pt-BR** como primário. Termos técnicos em inglês são intencionais e
fazem parte da identidade (TEE, KMS, WORM, DEO, mTLS, etc). Não traduzir siglas técnicas.