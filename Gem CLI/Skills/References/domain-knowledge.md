# Domain Knowledge — ARES Code Perfection

## Princípios de Design

### SOLID
| Princípio | Violação Comum | Sinal de Alerta |
|-----------|----------------|-----------------|
| **S** — Single Responsibility | Classe/função com múltiplas responsabilidades | >200 linhas, nome com "And" |
| **O** — Open/Closed | Switch/if-else em lógica de negócio | Adicionar feature = modificar classe existente |
| **L** — Liskov Substitution | Subclasse quebra contrato da base | Override que lança exceção inesperada |
| **I** — Interface Segregation | Interface "gorda" com métodos não usados | Implementação com métodos vazios/throw |
| **D** — Dependency Inversion | Instanciação direta de dependências concretas | `new ConcreteService()` dentro de classe |

### DRY / KISS / YAGNI
- **DRY**: Código duplicado > 3 vezes = extrair para função/módulo
- **KISS**: Se você precisa de comentário para explicar O QUE faz (não COMO/POR QUÊ), refatore
- **YAGNI**: Abstrações para casos de uso hipotéticos = débito técnico garantido

## Design Patterns — Quando Aplicar

### Criacionais
| Pattern | Quando Usar |
|---------|-------------|
| **Factory Method** | Criação complexa com variações; desacoplar instanciação |
| **Abstract Factory** | Famílias de objetos relacionados (ex: diferentes cloud providers) |
| **Builder** | Objetos com muitos parâmetros opcionais (evitar telescoping constructors) |
| **Singleton** | Recurso compartilhado único com estado global (usar com cautela em ambientes concorrentes) |

### Estruturais
| Pattern | Quando Usar |
|---------|-------------|
| **Adapter** | Integrar interfaces incompatíveis; wrap de libs legadas |
| **Decorator** | Adicionar comportamento sem herança; middleware chains |
| **Facade** | Simplificar subsistemas complexos; API pública limpa sobre lógica interna |
| **Proxy** | Lazy loading, cache, controle de acesso, logging transparente |

### Comportamentais
| Pattern | Quando Usar |
|---------|-------------|
| **Strategy** | Múltiplos if/else ou switch com lógica intercambiável |
| **Observer** | Notificações entre componentes desacoplados; event-driven |
| **Command** | Encapsular operações para undo/redo, filas, logging de auditoria |
| **Chain of Responsibility** | Pipeline de validações, middlewares, handlers |
| **State** | Objeto com comportamento que muda conforme estado interno |

### Cloud & Enterprise Patterns
- **Circuit Breaker**: Resiliência em chamadas externas (Hystrix/Resilience4j)
- **Saga**: Transações distribuídas sem 2PC; compensating transactions
- **CQRS**: Separação de leitura/escrita para escalabilidade assimétrica
- **Event Sourcing**: Auditoria completa via log imutável de eventos
- **Strangler Fig**: Migração incremental de monólito para microsserviços

## Complexidade Algorítmica — Big O

### Referência Rápida
| Complexidade | Classificação | Exemplo |
|-------------|---------------|---------|
| O(1) | Constante ✅ | Hash lookup, array index |
| O(log n) | Logarítmica ✅ | Binary search, balanced tree |
| O(n) | Linear ✅ | Single loop, linear scan |
| O(n log n) | Quase-linear ⚠️ | Merge sort, heap sort |
| O(n²) | Quadrática ❌ | Nested loops, bubble sort |
| O(2ⁿ) | Exponencial 🚨 | Recursão sem memoização |

### Problemas Comuns
- **Nested loops sobre coleções**: verificar se não há alternativa com Set/Map (O(n²) → O(n))
- **Sort desnecessário**: se só precisa de min/max, use heap ou linear scan
- **Recursão sem memoização**: Dynamic Programming ou iteração
- **String concatenation em loop**: usar StringBuilder / array join

## Performance — Checklist de Gargalos

### Database / ORM
- [ ] **N+1 Query**: loop que dispara query por item → usar eager loading / JOIN
- [ ] **Missing Index**: filtros sem índice em tabelas grandes
- [ ] **SELECT ***: buscar apenas colunas necessárias
- [ ] **Over-fetching**: ORM carregando relacionamentos não usados
- [ ] **Missing Pagination**: queries sem LIMIT em dados ilimitados

### Memória
- [ ] **Memory Leak**: objetos retidos em coleções estáticas/caches sem eviction
- [ ] **Large Object Allocation**: alocação de objetos grandes em hot paths
- [ ] **GC Pressure**: criação excessiva de objetos temporários em loops
- [ ] **Off-heap data structures**: avaliar para grandes volumes de dados

### Concorrência
- [ ] **Race Condition**: variável compartilhada sem sincronização
- [ ] **Deadlock**: lock ordering inconsistente entre threads
- [ ] **Thread Pool Exhaustion**: operações bloqueantes em pools limitados
- [ ] **False Sharing**: cache line contention em dados adjacentes

### I/O
- [ ] **Blocking I/O em thread principal**: usar async/await ou reactive patterns
- [ ] **Missing Connection Pooling**: nova conexão por request
- [ ] **No Batching**: múltiplas operações que poderiam ser batch
- [ ] **Chatty API**: muitas chamadas pequenas vs. poucas chamadas agregadas

## Métricas de Complexidade

### Complexidade Ciclomática (McCabe)
- **1-10**: Código simples ✅
- **11-20**: Complexidade moderada ⚠️ — considerar refatoração
- **21-50**: Alto risco de bugs 🔴 — refatoração prioritária
- **>50**: Não testável / inaceitável 🚨

### Complexidade Cognitiva (SonarQube)
Mede o esforço mental para entender o código:
- Incremento por: `if`, `else`, `switch`, loops, recursão, operadores lógicos aninhados
- Target: < 15 por função/método

## Segurança — OWASP Top 10 (2021)

| # | Risco | Padrão de Detecção |
|---|-------|-------------------|
| A01 | Broken Access Control | Autorização ausente em endpoints; IDOR |
| A02 | Cryptographic Failures | MD5/SHA1 para senhas; transmissão em plaintext |
| A03 | Injection (SQL/NoSQL/Command) | Concatenação de input em queries/comandos |
| A04 | Insecure Design | Ausência de threat modeling; lógica de negócio exposta |
| A05 | Security Misconfiguration | Debug mode em prod; secrets em código |
| A06 | Vulnerable Components | Dependências desatualizadas com CVEs conhecidos |
| A07 | Auth & Session Failures | Tokens sem expiração; senhas fracas aceitas |
| A08 | Software/Data Integrity Failures | Deserialização insegura; CI/CD sem verificação |
| A09 | Logging & Monitoring Failures | Ausência de audit trail; sem alertas de anomalia |
| A10 | SSRF | Request a URLs fornecidas pelo usuário sem validação |

## Infrastructure Awareness

### Serverless (AWS Lambda / Cloud Functions / Cloud Run)
- Minimizar cold starts: evitar imports pesados no top-level
- Stateless obrigatório: sem variáveis globais mutáveis entre invocações
- Timeout awareness: operações longas → SQS/Pub-Sub + async processing
- Memory = CPU no Lambda: ajustar memory para reduzir duração (FinOps)

### Kubernetes
- Readiness/Liveness probes: código deve ter health check semântico
- Resource limits: garantir que código respeita CPU/Memory limits
- Graceful shutdown: capturar SIGTERM para drain de conexões
- Horizontal scaling: código deve ser stateless ou usar external state store

### Edge Computing
- Bundle size crítico: tree-shaking, lazy loading
- Latência de cold start < 50ms
- Sem acesso a filesystem local
- Crypto APIs limitadas dependendo do runtime