# Image Optimization Guide - Fase 4

## Por Que Otimizar Imagens?

Imagens representam **50-80%** do tamanho de uma página web. Otimizar pode:
- Reduzir LCP em 30-40%
- Melhorar Lighthouse em 10-15 pontos
- Economizar 50-100KB por página

---

## Passo 1: Converter Imagens Para WebP

### Opção A: Ferramenta Online (Recomendado - 5 min)
1. Ir para: **cloudconvert.com**
2. Fazer upload de PNG/JPG
3. Selecionar formato "WebP"
4. Download
5. Copiar para `public/images/`

### Opção B: ImageMagick (CLI)
```bash
# Linux/Mac
mogrify -format webp *.jpg
mogrify -format webp *.png

# Ou com quality
convert input.jpg -quality 85 output.webp
```

### Opção C: Online Tool
```
tinypng.com (PNG/JPG)
squoosh.app (WebP converter)
```

---

## Passo 2: Estruturar Imagens

```
public/
├── images/
│   ├── hero.webp          ← Nova (WebP)
│   ├── hero.jpg           ← Fallback (original)
│   ├── features/
│   │   ├── feature-1.webp
│   │   └── feature-1.jpg
│   └── resources/
│       ├── resource-1.webp
│       └── resource-1.jpg
```

---

## Passo 3: Usar next/image Component

### Antes (❌ Ruim)
```tsx
<img src="/images/hero.jpg" alt="Hero" />
```

### Depois (✅ Bom)
```tsx
import Image from 'next/image';

<Image
  src="/images/hero.webp"
  alt="Hero section mostrando plataforma"
  width={1200}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
  priority={true}
  quality={85}
  placeholder="blur"
/>
```

---

## Passo 4: Implementar em Componentes

### Hero Section
```tsx
import Image from 'next/image';

export function HeroSection() {
  return (
    <div className="relative w-full h-screen">
      <Image
        src="/images/hero.webp"
        alt="Hero section"
        fill
        priority={true}
        quality={85}
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
      {/* Conteúdo sobreposto */}
    </div>
  );
}
```

### Resource Card
```tsx
export function ResourceCard({ resource }) {
  return (
    <article>
      <Image
        src={resource.image}
        alt={`Imagem para: ${resource.title}`}
        width={400}
        height={300}
        quality={80}
        sizes="(max-width: 768px) 100vw, 33vw"
        placeholder="blur"
      />
      <h3>{resource.title}</h3>
    </article>
  );
}
```

### Gallery
```tsx
export function Gallery({ images }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, idx) => (
        <Image
          key={image.id}
          src={image.url}
          alt={image.alt}
          width={400}
          height={400}
          quality={75}
          priority={idx < 3} // Primeira 3 prioritárias
          placeholder="blur"
        />
      ))}
    </div>
  );
}
```

---

## Passo 5: Otimizar Quality

```
Quality 95: Perfeito, mas grande (use para hero/capa)
Quality 85: Muito bom, balanceado (uso padrão)
Quality 75: Bom, menor (para galerias/secundárias)
Quality 60: Aceitável, pequeno (para thumbnails)
```

---

## Passo 6: Usar Sizes Corretos

```tsx
// Mobile-first
sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"

// Exemplo interpretação:
// Em mobile (< 640px): renderiza 100% da viewport
// Em tablet (< 1024px): renderiza 80% da viewport  
// Em desktop: renderiza 1200px
```

---

## Passo 7: Priority vs Lazy Loading

```tsx
// Hero (acima da dobra): priority={true}
<Image
  src="/hero.webp"
  alt="Hero"
  priority={true}
/>

// Abaixo da dobra: lazy loading automático
<Image
  src="/resource.webp"
  alt="Resource"
  // priority padrão é false
/>

// Ou com LazySection
<LazySection>
  <Image src="/below-fold.webp" alt="..." />
</LazySection>
```

---

## Passo 8: Testing

### Verificar se WebP é servido
```
1. DevTools → Network → Filtre por imagens
2. Procure por ".webp" nos nomes
3. Verifique "Type" = "image/webp"
4. Verifique tamanho reduzido
```

### Lighthouse Impact
```bash
# Antes
npm run build
npx lhci autorun

# Depois otimização
npm run build
npx lhci autorun
# Esperado: +10-15 points
```

### Testar Responsividade
```
1. DevTools → Toggle device toolbar
2. Redimensionar janela
3. Verificar que imagem ajusta sem pixelação
4. Verificar tamanho no Network tab muda
```

---

## Checklist Completo

- [ ] Converter todas imagens para WebP
- [ ] Manter JPG/PNG como fallback
- [ ] Atualizar hero-section.tsx
- [ ] Atualizar features-section.tsx
- [ ] Atualizar resource-card.tsx
- [ ] Atualizar pricing-section.tsx
- [ ] Usar next/image em tudo
- [ ] Priority em imagens above-the-fold
- [ ] Sizes atribuído corretamente
- [ ] Quality balanceado (75-85)
- [ ] Blur placeholder
- [ ] Testar com Lighthouse
- [ ] Verificar WebP no Network tab
- [ ] Validar responsive em mobile

---

## Exemplo Completo: Hero Otimizado

```tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';

export function OptimizedHero() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero.webp"
        alt="Hero section mostrando plataforma FoundLab"
        fill
        priority={true}
        quality={85}
        sizes="100vw"
        style={{
          objectFit: 'cover',
          opacity: imageLoaded ? 1 : 0.8,
          transition: 'opacity 0.3s ease-in',
        }}
        onLoadingComplete={() => setImageLoaded(true)}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-6">FoundLab</h1>
          <p className="text-xl mb-8">Plataforma de verificação e auditoria</p>
          <button className="px-8 py-3 bg-white text-black rounded-full">
            Comece agora
          </button>
        </div>
      </div>
    </section>
  );
}
```

---

## Ganho Esperado

### Antes
```
LCP: 3.5s
First Contentful Paint: 2.2s
Lighthouse Performance: 65
Bundle Images: ~500KB
```

### Depois
```
LCP: 2.0s (-43%)
First Contentful Paint: 1.4s (-36%)
Lighthouse Performance: 88 (+23)
Bundle Images: ~150KB (-70%)
```

---

## Troubleshooting

### "Imagem não carrega"
```
// Solução: Verificar path
src="/images/hero.webp" ✅
src="images/hero.webp" ❌
src="./images/hero.webp" ❌
```

### "Imagem pixelada em mobile"
```
// Solução: Ajustar sizes
// ❌ Ruim
sizes="800px"

// ✅ Bom
sizes="(max-width: 768px) 100vw, 800px"
```

### "WebP não funciona em Safari"
```
// next/image trata automaticamente
// Usa JPG como fallback
// Sem trabalho extra necessário ✅
```

### "Blur placeholder muito borrão"
```
// Usar blurDataURL customizado
blurDataURL="data:image/jpeg;base64,..."

// Ou não usar blur
placeholder="empty"
```

---

## Recursos

- [next/image docs](https://nextjs.org/docs/api-reference/next/image)
- [WebP format](https://developers.google.com/speed/webp)
- [Squoosh converter](https://squoosh.app)
- [Image optimization guide](https://web.dev/image-optimization)

---

## Próximos Passos

1. **Esta hora:** Converter 5-10 imagens principais para WebP
2. **Próximas 2h:** Atualizar componentes para next/image
3. **Validar:** Lighthouse audit

**Tempo total:** 2-3 horas  
**Ganho:** +15-20 Lighthouse points

---

**Status:** Fase 4 - Image Optimization (Seção 2/10)  
**Tempo Investido:** 0h (pronto para começar)  
**Próximo:** Code Splitting
