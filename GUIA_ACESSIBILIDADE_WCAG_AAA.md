# Guia de Acessibilidade WCAG AAA para FoundLab

## 1. Checklist de Componentes

### Para cada componente novo, verificar:

#### Semântica HTML ✓
- [ ] Usar elementos HTML semânticos (button, a, form, etc)
- [ ] Estrutura lógica com headings (h1 → h6)
- [ ] Listas semânticas (ul, ol, li)
- [ ] Tabelas semânticas (table, thead, tbody, th, td)

#### ARIA Attributes ✓
- [ ] Botões sem texto: aria-label
- [ ] Links sem texto: aria-label
- [ ] Componentes customizados: role, aria-*
- [ ] Regions: aria-label ou aria-labelledby
- [ ] Conteúdo dinâmico: aria-live, aria-atomic

#### Focus Management ✓
- [ ] Focus visible em todos elementos interativos
- [ ] Ordem lógica de tab (tabindex raro, use ordem DOM)
- [ ] Focus trap em modais
- [ ] Focus restaurado após fechar modal

#### Color & Contrast ✓
- [ ] Contraste 7:1 para normal text (WCAG AAA)
- [ ] Contraste 4.5:1 para textos pequenos
- [ ] Contraste 3:1 para componentes UI
- [ ] Não usar cor como único indicador
- [ ] Testar com simulador de daltonismo

#### Imagens ✓
- [ ] Alt text descritivo (não "imagem")
- [ ] Alt="" para imagens decorativas
- [ ] aria-hidden="true" para ícones decorativos
- [ ] Não usar imagens com texto sem alt

#### Formulários ✓
- [ ] Label associada (for/id)
- [ ] Placeholder NÃO substitui label
- [ ] Mensagens de erro claras
- [ ] aria-required, aria-invalid, aria-describedby
- [ ] Keyboard accessible (tab, enter, arrow keys)

#### Animações ✓
- [ ] Respeitar prefers-reduced-motion
- [ ] Sem flash > 3 por segundo (seizure risk)
- [ ] Sem movimento auto (user-initiated)
- [ ] Pausable se > 5 segundos

---

## 2. Testando Acessibilidade

### Ferramentas Automáticas

#### axe DevTools (Recomendado)
```
1. Instalar extensão Chrome: axe DevTools
2. Abrir DevTools (F12)
3. Ir para aba "axe DevTools"
4. Clicar "Scan ALL of my page"
5. Fixar todos issues (especialmente Violations)
```

#### WAVE (WebAIM)
```
1. Instalar extensão Firefox/Chrome
2. Abrir página
3. Clicar ícone WAVE
4. Revisar Errors e Contrast errors
```

#### Lighthouse (Chrome DevTools)
```
1. F12 → Lighthouse tab
2. Selecionar "Accessibility"
3. Clicar "Analyze page load"
4. Revisar failed audits
```

### Testes Manuais

#### Teclado Only
```
1. Desconectar mouse
2. Navegar com Tab
3. Ativar com Enter/Space
4. Sair de dropdowns com Escape
5. Navegar com Arrow keys em menus
```

#### Screen Reader (NVDA - Grátis)
```
1. Baixar NVDA: nvaccess.org
2. Abrir página com NVDA ativo
3. Navegar com:
   - Tab: próximo elemento
   - H: próximo heading
   - L: próximo link
   - B: próximo botão
4. Escutar se tudo faz sentido
```

#### Color Contrast
```
1. WebAIM Contrast Checker: webaim.org/resources/contrastchecker
2. Copiar cor foreground e background
3. Verificar ratio (mínimo 4.5:1, ideal 7:1)
```

#### Zoom & Responsive
```
1. Zoom até 200% (Ctrl++)
2. Verificar se layout não quebra
3. Teste em mobile (320px width)
4. Verificar sem scroll horizontal
```

---

## 3. Exemplos Corretos

### Button com Aria Label
```tsx
// ❌ Ruim
<button>→</button>

// ✅ Bom
<button aria-label="Próximo item">→</button>
```

### Link com Aria Label
```tsx
// ❌ Ruim
<a href="/whitepaper">
  <img src="icon.svg" />
</a>

// ✅ Bom
<a href="/whitepaper" aria-label="Baixar whitepaper técnico">
  <img src="icon.svg" alt="" aria-hidden="true" />
</a>
```

### Formulário Acessível
```tsx
// ❌ Ruim
<input type="email" placeholder="seu@email.com" />

// ✅ Bom
<>
  <label htmlFor="email">Email</label>
  <input
    id="email"
    type="email"
    aria-required="true"
    aria-describedby="email-help"
  />
  <small id="email-help">Usaremos para contato</small>
</>
```

### Componente Customizado
```tsx
// ✅ Bom
<div
  role="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
  aria-label="Abrir menu"
>
  Menu
</div>
```

### Imagem com Alt
```tsx
// ❌ Ruim
<img src="chart.svg" alt="chart" />

// ✅ Bom
<img
  src="chart.svg"
  alt="Gráfico mostrando crescimento de 40% em Q2 2024"
/>

// ✅ Decorativa
<img src="decorative-line.svg" alt="" aria-hidden="true" />
```

---

## 4. Checklist Final para Deploy

Antes de fazer deploy, completar:

### Automated Testing
- [ ] axe DevTools: 0 violations
- [ ] WAVE: 0 errors
- [ ] Lighthouse Accessibility: 90+

### Manual Testing
- [ ] Navegação com teclado completa
- [ ] Screen reader (NVDA/JAWS) funcional
- [ ] Zoom 200% sem quebras
- [ ] Mobile (320px) responsivo
- [ ] Contraste 7:1 em texto principal

### Code Review
- [ ] ARIA labels em buttons sem texto
- [ ] Alt text em imagens
- [ ] Labels em formulários
- [ ] Ordem de tab lógica
- [ ] Cores não usadas como único indicador
- [ ] Animações respeitam prefers-reduced-motion

### Performance
- [ ] LCP < 2.5s
- [ ] CLS < 0.1
- [ ] FID < 100ms

### Documentação
- [ ] Componentes documentados com examples
- [ ] Guia de uso incluído
- [ ] A11y notes em README

---

## 5. Recursos Externos

| Recurso | Tipo | URL |
|---------|------|-----|
| WCAG 2.1 | Especificação | w3.org/WAI/WCAG21/quickref |
| WebAIM | Guia prático | webaim.org |
| a11y Project | Checklist | a11yproject.com |
| Inclusive Components | Componentes | inclusive-components.design |
| WAI-ARIA | Especificação | w3.org/WAI/ARIA |

---

## 6. Perguntas Frequentes

**P: Como fazer imagem decorativa acessível?**
R: Use `alt=""` e `aria-hidden="true"`

**P: Quando usar aria-label vs aria-labelledby?**
R: aria-label para descrição curta; aria-labelledby quando label já existe no DOM

**P: Qual contraste é necessário?**
R: WCAG AAA = 7:1 para normal text (recomendado)

**P: Como testar screen reader?**
R: Instale NVDA (grátis), use apenas teclado, escute o conteúdo

**P: Preciso de estilos especiais para focus?**
R: Sim! Use outline contraste 4.5:1 com 2px offset

---

## Status FoundLab

Componentes com A11y AAA completa:
- ✅ BreadcrumbContextual
- ✅ SectionPills
- ✅ FloatingJumpMenu
- ✅ ResourceCard
- ✅ ResourceGrid
- ✅ InteractiveTimeline
- ✅ TrustIndicators
- ✅ AnimatedCounter

Todos implementados com:
- ARIA labels semânticos
- Focus management
- Keyboard navigation
- 7:1 color contrast
- prefers-reduced-motion support
