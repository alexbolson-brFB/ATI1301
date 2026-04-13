# 🧩 COMPONENTES INOVADORES - Especificações Técnicas

---

## 1. ResourceCard (Whitepapers, Blogs, Documentos)

### Especificação de Design

```tsx
// components/resource-card.tsx
interface ResourceCardProps {
  type: 'whitepaper' | 'blog' | 'case-study' | 'video' | 'guide';
  title: string;
  description: string;
  thumbnail?: string;
  metadata: {
    author?: string;
    date?: string;
    readTime?: number;
    views?: number;
  };
  tags?: string[];
  linkKey: LinkKey;
  featured?: boolean;
  variant?: 'default' | 'compact' | 'featured';
}

export function ResourceCard(props: ResourceCardProps) {
  return (
    <div className="group relative bg-background border border-border rounded-lg overflow-hidden hover:border-accent transition-colors">
      {/* Thumbnail Area */}
      <div className="relative h-40 bg-muted overflow-hidden">
        <LazyImage src={thumbnail} alt={title} />
        <Badge className="absolute top-3 left-3">{type}</Badge>
      </div>

      {/* Content Area */}
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-2 group-hover:text-accent">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          {author && <span>{author}</span>}
          {date && <span>{formatDate(date)}</span>}
          {readTime && <span>{readTime} min read</span>}
        </div>

        {/* Tags */}
        {tags && (
          <div className="flex gap-2 flex-wrap mb-4">
            {tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* CTA */}
        <SafeLinkButton
          linkKey={linkKey}
          variant="primary"
          size="sm"
          className="w-full"
        >
          Download {getIcon(type)}
        </SafeLinkButton>
      </div>

      {/* Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}
```

### Visual da Tela

```
┌──────────────────────────┐
│   📄 [Thumbnail Image]   │
│                          │
├──────────────────────────┤
│ Blockchain Verification │
│ Technical Deep Dive      │
│ into our architecture... │
│                          │
│ FoundLab | 2024 | 15min  │
│                          │
│ #blockchain #security    │
│                          │
│ [Download Whitepaper →]  │
└──────────────────────────┘
```

---

## 2. ResourceGrid (Galeria de Recursos)

### Especificação

```tsx
// components/resource-grid.tsx
interface ResourceGridProps {
  resources: ResourceCardProps[];
  filter?: {
    types?: string[];
    tags?: string[];
    search?: string;
  };
  sorting?: 'newest' | 'popular' | 'trending';
  pageSize?: number;
}

export function ResourceGrid(props: ResourceGridProps) {
  const [filteredResources, setFilteredResources] = useState(props.resources);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Resources & Documentation</h2>
          <p className="text-muted-foreground">Explore our collection of whitepapers, guides, and case studies</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {['whitepaper', 'blog', 'video'].map(type => (
            <Button
              key={type}
              variant={selectedType === type ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedType(selectedType === type ? null : type)}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map(resource => (
          <ResourceCard key={resource.title} {...resource} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination />
    </section>
  );
}
```

---

## 3. InteractiveTimeline (Roadmap Visual)

### Especificação

```tsx
// components/interactive-timeline.tsx
interface TimelineItem {
  phase: string;
  title: string;
  description?: string;
  color?: string;
  items?: string[];
  status: 'completed' | 'in-progress' | 'upcoming';
  date?: string;
}

export function InteractiveTimeline(props: { items: TimelineItem[] }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* Desktop: Horizontal Timeline */}
      <div className="hidden lg:flex justify-between relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent/50 to-muted -z-10" />

        {/* Timeline Items */}
        {props.items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-4 flex-1">
            {/* Circle Indicator */}
            <button
              onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all hover:scale-110 ${
                item.status === 'completed'
                  ? 'bg-accent text-background'
                  : 'bg-muted text-foreground'
              }`}
            >
              {idx + 1}
            </button>

            {/* Phase Label */}
            <span className="text-sm font-medium text-center">{item.phase}</span>

            {/* Expandable Content */}
            {expandedIndex === idx && (
              <div className="absolute top-20 bg-background border border-border rounded-lg p-4 shadow-lg z-10 min-w-[200px]">
                <h4 className="font-bold mb-2">{item.title}</h4>
                {item.description && (
                  <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                )}
                {item.items && (
                  <ul className="space-y-1">
                    {item.items.map((i, idx) => (
                      <li key={idx} className="text-sm flex gap-2">
                        <span className="text-accent">✓</span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: Vertical Timeline */}
      <div className="lg:hidden space-y-6">
        {props.items.map((item, idx) => (
          <div key={idx} className="relative pl-8 pb-6">
            {/* Line Connector */}
            <div className="absolute left-3 top-8 bottom-0 w-1 bg-accent" />

            {/* Circle */}
            <button className="absolute left-0 top-0 w-8 h-8 rounded-full bg-accent text-background flex items-center justify-center font-bold text-sm">
              {idx + 1}
            </button>

            {/* Content */}
            <card className="border border-border rounded-lg p-4">
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </card>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 4. TrustIndicators (Badges de Confiança)

### Especificação

```tsx
// components/trust-indicators.tsx
interface TrustIndicator {
  type: 'certification' | 'metric' | 'badge' | 'award';
  title: string;
  description?: string;
  icon: ReactNode;
  color?: string;
  verified?: boolean;
}

export function TrustIndicators(props: { indicators: TrustIndicator[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {props.indicators.map((indicator, idx) => (
        <div
          key={idx}
          className="bg-muted border border-border rounded-lg p-4 text-center group hover:border-accent transition-colors"
        >
          {/* Icon */}
          <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
            {indicator.icon}
          </div>

          {/* Title */}
          <h4 className="font-semibold text-sm mb-1">{indicator.title}</h4>

          {/* Description */}
          {indicator.description && (
            <p className="text-xs text-muted-foreground">{indicator.description}</p>
          )}

          {/* Verification Badge */}
          {indicator.verified && (
            <div className="text-xs text-accent font-medium mt-2">✓ Verified</div>
          )}
        </div>
      ))}
    </div>
  );
}
```

### Exemplo de Uso

```tsx
<TrustIndicators
  indicators={[
    {
      type: 'certification',
      title: 'ISO 27001',
      description: 'Security Certified',
      icon: '🔐',
      verified: true,
    },
    {
      type: 'badge',
      title: 'SOC 2 Type II',
      description: 'Compliant',
      icon: '✓',
      color: 'accent',
    },
    {
      type: 'metric',
      title: '500K+',
      description: 'Audits Processed',
      icon: '📊',
    },
  ]}
/>
```

---

## 5. ContextualLink (Links Inteligentes)

### Especificação

```tsx
// components/contextual-link.tsx
interface ContextualLinkProps {
  href: string;
  type?: 'whitepaper' | 'blog' | 'external' | 'internal';
  preview?: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  trackingEvent?: string;
  externalIcon?: boolean;
}

export function ContextualLink(props: ContextualLinkProps) {
  const [showPreview, setShowPreview] = useState(false);

  const icons = {
    whitepaper: '📄',
    blog: '📝',
    external: '↗',
    video: '🎥',
  };

  return (
    <div className="relative inline-block">
      {/* Link Itself */}
      <a
        href={props.href}
        className="text-accent hover:underline flex items-center gap-1 transition-all group"
        onMouseEnter={() => props.preview && setShowPreview(true)}
        onMouseLeave={() => setShowPreview(false)}
      >
        {props.children}
        {props.externalIcon && (
          <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
            {icons[props.type || 'external']}
          </span>
        )}
      </a>

      {/* Preview Tooltip (Desktop Only) */}
      {showPreview && props.preview && (
        <div className="absolute bottom-full left-0 mb-2 bg-background border border-border rounded-lg shadow-lg p-3 z-50 w-64 hidden md:block">
          <h4 className="font-semibold text-sm mb-1">{props.title}</h4>
          {props.description && (
            <p className="text-xs text-muted-foreground mb-2">{props.description}</p>
          )}
          <div className="flex gap-2 items-center text-xs text-muted-foreground">
            <span>{icons[props.type || 'external']}</span>
            <span>{props.type === 'external' ? 'Opens in new tab' : 'View'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## 6. FloatingActionMenu (FAB Sistema)

### Especificação

```tsx
// components/floating-action-menu.tsx
interface FloatingAction {
  icon: ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  color?: string;
}

export function FloatingActionMenu(props: { actions: FloatingAction[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Menu */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 space-y-3 animate-fade-in-up">
          {props.actions.map((action, idx) => (
            <button
              key={idx}
              className="w-12 h-12 rounded-full bg-muted hover:bg-accent text-foreground flex items-center justify-center shadow-lg transition-all hover:scale-110"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {action.label && (
                <span className="mr-2 text-xs whitespace-nowrap">{action.label}</span>
              )}
              {action.icon}
            </button>
          ))}
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full bg-accent text-background flex items-center justify-center shadow-lg transition-all hover:scale-110 ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        ✕ {/* Muda para + quando fechado */}
      </button>
    </div>
  );
}
```

---

## 7. FeatureComparisonTable (Comparação Interativa)

### Especificação

```tsx
// components/feature-comparison-table.tsx
interface ComparisonRow {
  feature: string;
  plans: {
    [planName: string]: {
      included: boolean;
      value?: string | number;
      info?: string;
    };
  };
}

export function FeatureComparisonTable(props: {
  rows: ComparisonRow[];
  planNames: string[];
}) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {props.rows.map((row, idx) => (
          <card key={idx} className="border border-border rounded-lg p-4">
            <h4 className="font-semibold mb-3">{row.feature}</h4>
            <div className="space-y-2">
              {props.planNames.map(plan => (
                <div key={plan} className="flex justify-between items-center">
                  <span className="text-sm">{plan}</span>
                  {row.plans[plan].included ? (
                    <span className="text-accent">✓</span>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </div>
              ))}
            </div>
          </card>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-4 font-semibold">Feature</th>
              {props.planNames.map(plan => (
                <th
                  key={plan}
                  className="text-center py-4 px-4 font-semibold cursor-pointer hover:bg-muted transition-colors"
                  onClick={() => setSelectedPlan(selectedPlan === plan ? null : plan)}
                >
                  {plan}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.rows.map((row, idx) => (
              <tr
                key={idx}
                className={`border-b border-border hover:bg-muted transition-colors ${
                  expandedRow === idx ? 'bg-muted/50' : ''
                }`}
              >
                <td className="py-4 px-4 font-medium">{row.feature}</td>
                {props.planNames.map(plan => (
                  <td key={plan} className="text-center py-4 px-4">
                    {row.plans[plan].included ? (
                      <span className="text-accent text-lg">✓</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                    {row.plans[plan].value && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {row.plans[plan].value}
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

---

## 8. AnimatedStatCounter

### Especificação

```tsx
// components/animated-stat-counter.tsx
interface AnimatedStatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  format?: 'number' | 'percentage' | 'currency';
  startAnimation?: 'immediate' | 'onScroll' | 'onView';
  color?: string;
}

export function AnimatedStatCounter(props: AnimatedStatCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateValue();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateValue = () => {
    const duration = props.duration || 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
      setDisplayValue(Math.floor(props.value * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplayValue(props.value);
      }
    };

    requestAnimationFrame(tick);
  };

  const formattedValue = props.format === 'percentage' 
    ? `${displayValue}%`
    : props.format === 'currency'
    ? `$${displayValue.toLocaleString()}`
    : displayValue.toLocaleString();

  return (
    <div ref={elementRef} className={`text-center text-accent font-bold ${props.color}`}>
      <div className="text-4xl md:text-5xl">{props.prefix}{formattedValue}{props.suffix}</div>
      <p className="text-muted-foreground text-sm mt-2">{props.label}</p>
    </div>
  );
}
```

---

## 9. GlobalResourceRegistry (Mapa de Recursos)

### Especificação

```tsx
// lib/resource-registry.ts
export const RESOURCE_REGISTRY = {
  WHITEPAPERS: {
    TECHNICAL: {
      title: 'Technical Architecture',
      description: 'Deep dive into our verification system',
      linkKey: 'WHITEPAPER_TECHNICAL',
      category: 'technical',
    },
    SECURITY: {
      title: 'Security & Compliance',
      description: 'How we ensure data integrity',
      linkKey: 'WHITEPAPER_SECURITY',
      category: 'technical',
    },
  },
  CASE_STUDIES: {
    ENTERPRISE: {
      title: 'Enterprise Implementation',
      description: 'Success story from leading firm',
      linkKey: 'CASE_STUDY_ENTERPRISE',
      category: 'business',
    },
  },
  GUIDES: {
    GETTING_STARTED: {
      title: 'Getting Started Guide',
      description: 'Step-by-step setup instructions',
      linkKey: 'GUIDE_GETTING_STARTED',
      category: 'technical',
    },
  },
};

// Uso em componentes:
export function ResourceLibrary() {
  return (
    <div>
      {Object.entries(RESOURCE_REGISTRY).map(([category, resources]) => (
        <section key={category}>
          <h2>{category}</h2>
          <div className="grid gap-4">
            {Object.entries(resources).map(([key, resource]) => (
              <ResourceCard key={key} {...resource} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
```

---

## 📋 Checklist de Implementação

- [ ] Criar base styles em globals.css
- [ ] Implementar ResourceCard
- [ ] Implementar ResourceGrid com filtros
- [ ] Criar InteractiveTimeline
- [ ] Adicionar TrustIndicators
- [ ] Implementar ContextualLink
- [ ] Criar FloatingActionMenu (opcional)
- [ ] Adicionar FeatureComparisonTable
- [ ] Implementar AnimatedStatCounter
- [ ] Testar acessibilidade em todos
- [ ] Testar responsividade mobile/tablet
- [ ] Performance audit (LCP, CLS, FID)
- [ ] Testes de usabilidade com usuários

---

**Próximos:** Implementar estes componentes em ordem de prioridade conforme Roadmap de Design.
