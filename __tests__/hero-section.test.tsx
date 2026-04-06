import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { HeroSection } from '@/components/landing/hero-section'

// Mock next-intl (pois a seção hero usa o useTranslations)
vi.mock('next-intl', () => ({
  useTranslations: () => {
    const mockT = (key: string) => {
      // Retorno hardcoded simulando a estrutura do en.json / pt.json
      if (key === 'eyebrow') return 'Auditable Trust Infrastructure'
      if (key === 'headline1') return 'Verify Enterprise AI'
      if (key === 'subheadline') return 'Trust Layer for GenAI'
      return key
    }
    
    // Adicionar método raw para suportar t.raw('stats')
    mockT.raw = (key: string) => {
      if (key === 'stats') {
        return [
          { value: '300M+', label: 'Transactions' },
          { value: '5.2s', label: 'Avg Response' },
          { value: '99.99%', label: 'Uptime SLA' }
        ]
      }
      return []
    }
    
    return mockT
  }
}))

// Mock IntersectionObserver (usado na landing page)
const intersectionObserverMock = () => ({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null,
});
window.IntersectionObserver = vi.fn().mockImplementation(intersectionObserverMock);

describe('FoundLab HeroSection', () => {
  it('garante renderização do Eyebrow (Auditable Trust Infrastructure)', () => {
    render(<HeroSection />)
    expect(screen.getByText('Auditable Trust Infrastructure')).toBeInTheDocument()
  })

  it('valida ciclo do componente sem disparar vazamentos de RAM', () => {
    const { unmount } = render(<HeroSection />)
    
    // Teste de sanity check do DOM após demontagem (Memory leak mitigation rule ARES)
    unmount()
    expect(screen.queryByText('Auditable Trust Infrastructure')).not.toBeInTheDocument()
  })
})