# Design Tokens - Guia de Uso

## Visão Geral

Os design tokens estão centralizados em `lib/design-tokens.ts`. Este arquivo contém toda a linguagem visual do FoundLab em um único lugar, facilitando manutenção e atualização.

## Importando Tokens

```typescript
import { colors, typography, spacing, shadows, transitions } from '@/lib/design-tokens';

// Uso em componentes
const buttonStyle = {
  backgroundColor: colors.accent[600], // #EC95C4
  padding: `${spacing[2]} ${spacing[4]}`, // 8px 16px
  borderRadius: '8px',
  fontSize: typography.fontSize.sm,
  fontFamily: typography.fontFamily.sans,
  transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
};
```

## Paleta de Cores

### Cores Primárias

- **Preto (Primary):** `colors.primary[800]` = `#0A0A0A`
- **Rosa (Accent):** `colors.accent[600]` = `#EC95C4`
- **Azul Tech:** `colors.tech[500]` = `#4F46E5`
- **Ciano:** `colors.cyan[600]` = `#00D9FF`

### Exemplos de Uso

```typescript
// Em styled components
const card = css`
  background-color: ${colors.primary[800]};
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: ${spacing[6]};
`;

// Em Tailwind (se extendido)
<div className="bg-primary-800 border border-white/10 p-6">
  {/* content */}
</div>

// Em componentes React
<button style={{ backgroundColor: colors.accent[600] }}>
  Click me
</button>
```

## Sistema de Espaçamento

Base: 4px

```typescript
spacing[1]  // 4px
spacing[2]  // 8px
spacing[3]  // 12px
spacing[4]  // 16px
spacing[6]  // 24px
spacing[8]  // 32px
spacing[12] // 48px
spacing[16] // 64px
```

### Exemplo com Padding

```typescript
// Em componentes
<div style={{ 
  padding: `${spacing[4]} ${spacing[6]}` // 16px 24px
}}>
</div>

// Em styled components
const Container = styled.div`
  padding: ${spacing[8]};
  margin-bottom: ${spacing[6]};
`;
```

## Tipografia

### Escada Harmônica (1.125)

```typescript
// Sizes
typography.fontSize.xs    // 0.75rem (12px)
typography.fontSize.sm    // 0.875rem (14px)
typography.fontSize.base  // 1rem (16px)
typography.fontSize.lg    // 1.125rem (18px)
typography.fontSize.xl    // 1.266rem (20px)
typography.fontSize['2xl'] // 1.424rem (23px)
typography.fontSize['3xl'] // 1.602rem (26px)
typography.fontSize['5xl'] // 2.027rem (32px)

// Weights
typography.fontWeight.normal    // 400
typography.fontWeight.medium    // 500
typography.fontWeight.semibold  // 600
typography.fontWeight.bold      // 700

// Line heights
typography.lineHeight.tight     // 1.2
typography.lineHeight.normal    // 1.5
typography.lineHeight.relaxed   // 1.625
```

### Exemplo

```typescript
<h1 style={{
  fontSize: typography.fontSize['5xl'],
  fontWeight: typography.fontWeight.bold,
  lineHeight: typography.lineHeight.tight,
  fontFamily: typography.fontFamily.sans,
}}>
  Headline
</h1>

<p style={{
  fontSize: typography.fontSize.base,
  fontWeight: typography.fontWeight.normal,
  lineHeight: typography.lineHeight.relaxed,
}}>
  Body text with better readability
</p>
```

## Sombras (Shadows)

```typescript
// Subtle shadows
shadows.sm   // Subtle depth
shadows.md   // Medium depth
shadows.lg   // Elevated depth

// Glow effects
shadows['glow-pink']   // Rosa neon glow
shadows['glow-cyan']   // Ciano glow
shadows['glow-tech']   // Azul tech glow

// Inner shadows
shadows['inner-subtle']   // Subtle inner glow
shadows['inner-accent']   // Accent inner shadow
```

### Exemplo

```typescript
<div style={{
  boxShadow: shadows.lg,
}}>
  Elevated card
</div>

<button style={{
  boxShadow: shadows['glow-pink'],
  transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
}}>
  Glow button
</button>
```

## Transições e Animações

### Durações

```typescript
transitions.durations.fastest  // 50ms
transitions.durations.faster   // 100ms
transitions.durations.fast     // 150ms
transitions.durations.normal   // 300ms (padrão)
transitions.durations.slow     // 500ms
transitions.durations.slower   // 700ms
```

### Timing Functions (Easing)

```typescript
// Standard easing
transitions.timingFunctions.in      // ease-in
transitions.timingFunctions.out     // ease-out
transitions.timingFunctions.inOut   // ease-in-out

// Spring physics (main)
transitions.timingFunctions.springMedium 
  // cubic-bezier(0.34, 1.56, 0.64, 1)
  // Used for smooth, bouncy interactions

// Custom smooth
transitions.timingFunctions.smooth  // cubic-bezier(0.4, 0.0, 0.2, 1)
```

### Exemplo

```typescript
const smoothTransition = css`
  transition: all ${transitions.durations.normal} 
    ${transitions.timingFunctions.springMedium};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${shadows.lg};
  }
`;

// Uso em componentes
<button style={{
  transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
  onMouseEnter: () => /* spring animation */,
}}>
  Smooth hover effect
</button>
```

## Border Radius

```typescript
borderRadius.xs      // 2px
borderRadius.sm      // 4px
borderRadius.md      // 6px
borderRadius.lg      // 8px
borderRadius.xl      // 12px (buttons)
borderRadius['2xl']  // 16px (cards)
borderRadius['3xl']  // 24px (large elements)
borderRadius.full    // 9999px (pills)
```

### Exemplo

```typescript
const Card = styled.div`
  border-radius: ${borderRadius.xl};
  padding: ${spacing[6]};
`;

const PillButton = styled.button`
  border-radius: ${borderRadius.full};
  padding: ${spacing[3]} ${spacing[6]};
`;
```

## Z-Index

Escala para manter ordem de sobreposição consistente:

```typescript
zIndex.hide          // -1
zIndex.base          // 0
zIndex.dropdown      // 1000
zIndex.sticky        // 1020
zIndex.fixed         // 1030
zIndex.modal         // 1040
zIndex.popover       // 1050
zIndex.tooltip       // 1060
zIndex.notification  // 1070
```

### Exemplo

```typescript
<div style={{ position: 'sticky', zIndex: zIndex.sticky }}>
  Sticky Header
</div>

<div style={{ position: 'fixed', zIndex: zIndex.modal }}>
  Modal Overlay
</div>
```

## Breakpoints (Responsive)

```typescript
breakpoints.xs      // 320px
breakpoints.sm      // 640px
breakpoints.md      // 768px
breakpoints.lg      // 1024px
breakpoints.xl      // 1280px
breakpoints['2xl']  // 1536px
```

### Exemplo com Media Queries

```typescript
const ResponsiveContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;

  @media (min-width: ${breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
```

## Presets (Combinações Úteis)

Combinações prontas de propriedades comuns:

```typescript
// Card base style
presets.cardBase
// {
//   backgroundColor: colors.neutral.black,
//   borderRadius: borderRadius.xl,
//   border: `1px solid rgba(255, 255, 255, 0.1)`,
//   padding: spacing[6],
// }

// Button base style
presets.buttonBase
// {
//   fontWeight: typography.fontWeight.medium,
//   fontSize: typography.fontSize.sm,
//   padding: `${spacing[2]} ${spacing[4]}`,
//   borderRadius: borderRadius.lg,
//   transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
//   cursor: 'pointer',
// }

// Smooth transition
presets.smoothTransition
// `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`
```

### Exemplo

```typescript
const Card = styled.div`
  ${presets.cardBase};
  
  &:hover {
    box-shadow: ${shadows.lg};
  }
`;

const Button = styled.button`
  ${presets.buttonBase};
  background-color: ${colors.accent[600]};
  color: white;
  
  &:hover {
    background-color: ${colors.accent[700]};
    transform: translateY(-2px);
  }
`;
```

## Classes CSS Avançadas

Além dos tokens, você tem acesso às classes de animação em `animations-advanced.css`:

```html
<!-- Spring animations -->
<div class="animate-spring-bounce">Bouncing element</div>
<div class="animate-spring-bounce-x">Bouncing horizontally</div>

<!-- Interactive effects -->
<button class="interactive-lift">Lifts on hover</button>
<button class="interactive-glow">Glows on hover</button>
<button class="interactive-press">Press effect on click</button>

<!-- Entrance animations -->
<div class="animate-blur-fade-in">Fades in with blur</div>
<div class="animate-slide-in-up">Slides in from bottom</div>

<!-- Loop animations -->
<div class="animate-breathe">Breathing animation</div>
<div class="animate-float">Floating animation</div>

<!-- Stagger animations -->
<div class="stagger-child">Item 1</div>
<div class="stagger-child">Item 2 (100ms delay)</div>
<div class="stagger-child">Item 3 (200ms delay)</div>
```

## Manutenção e Atualização

### Para Atualizar Cores

Edite `lib/design-tokens.ts`:

```typescript
// Antes
accent: {
  600: '#EC95C4',
},

// Depois
accent: {
  600: '#NEW_COLOR_HEX',
},
```

Todas as referências serão automaticamente atualizadas.

### Para Atualizar Tipografia

```typescript
typography.fontSize['5xl'] = 'novo_tamanho';
typography.fontFamily.sans = '"nova-font", fallback';
```

### Para Adicionar Novas Animações

Adicione em `app/animations-advanced.css`:

```css
@keyframes meuaEfeitoCustomizado {
  0% { /* ... */ }
  100% { /* ... */ }
}

.animate-meu-efeito {
  animation: meuEfeitoCustomizado 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

## Best Practices

✅ **DO:**
- Use design tokens para tudo
- Prefira `spacing` em vez de valores arbitrários
- Use `transitions.timingFunctions.springMedium` para interatividade
- Respeite `prefers-reduced-motion`

❌ **DON'T:**
- Não use valores hardcoded de cor (`#FFFFFF`)
- Não misture tamanhos de fonte (use escada harmônica)
- Não crie sombras customizadas (use preset)
- Não ignore acessibilidade (contrast, focus states)

## Exemplos Completos

### Botão com Tema

```typescript
const StyledButton = styled.button`
  background-color: ${colors.accent[600]};
  color: white;
  padding: ${spacing[3]} ${spacing[6]};
  border-radius: ${borderRadius.lg};
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  transition: ${presets.smoothTransition};
  border: none;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accent[700]};
    box-shadow: ${shadows['glow-pink']};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid ${colors.accent[600]};
    outline-offset: 2px;
  }

  @media (max-width: ${breakpoints.md}) {
    width: 100%;
  }
`;
```

### Card Responsivo

```typescript
const Card = styled.div`
  background-color: ${colors.primary[800]};
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${borderRadius['2xl']};
  padding: ${spacing[6]};
  box-shadow: ${shadows.md};
  transition: ${presets.smoothTransition};

  &:hover {
    box-shadow: ${shadows.lg};
    transform: translateY(-4px);
  }

  @media (min-width: ${breakpoints.lg}) {
    padding: ${spacing[8]};
  }
`;
```

### Typography Component

```typescript
const Heading = styled.h2`
  font-size: ${typography.fontSize['5xl']};
  font-weight: ${typography.fontWeight.bold};
  line-height: ${typography.lineHeight.tight};
  font-family: ${typography.fontFamily.sans};
  color: white;
  margin-bottom: ${spacing[4]};

  @media (max-width: ${breakpoints.md}) {
    font-size: ${typography.fontSize['3xl']};
  }
`;

const Body = styled.p`
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.normal};
  line-height: ${typography.lineHeight.relaxed};
  color: rgba(255, 255, 255, 0.8);
  max-width: 65ch;
`;
```

## Próximos Passos

1. Use estes tokens em todos componentes novos
2. Gradualmente refatore componentes existentes
3. Mantenha este arquivo atualizado conforme evolui o design
4. Documente novas adições para a equipe

