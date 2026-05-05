/**
 * Links Configuration System
 * Centraliza todos os links externos da aplicação para facilitar atualizações
 * Suporta variáveis de ambiente para flexibilidade em diferentes ambientes
 */

export const LINKS = {
  // Documentation & Whitepapers
  WHITEPAPER_TECHNICAL: process.env.NEXT_PUBLIC_WHITEPAPER_TECHNICAL_URL || '/whitepaper-technical',
  WHITEPAPER_SECURITY: process.env.NEXT_PUBLIC_WHITEPAPER_SECURITY_URL || '/whitepaper-security',
  WHITEPAPER_COMPLIANCE: process.env.NEXT_PUBLIC_WHITEPAPER_COMPLIANCE_URL || '/whitepaper-compliance',
  
  // Deployment & Onboarding
  DEPLOYMENT_GCP: process.env.NEXT_PUBLIC_DEPLOYMENT_GCP_URL || '/deploy-gcp',
  DOCUMENTATION: process.env.NEXT_PUBLIC_DOCUMENTATION_URL || 'https://docs.foundlab.io',
  
  // Support & Auth
  SIGN_IN: process.env.NEXT_PUBLIC_SIGN_IN_URL || '/signin',
  SIGN_UP: process.env.NEXT_PUBLIC_SIGN_UP_URL || '/signup',
  SUPPORT: process.env.NEXT_PUBLIC_SUPPORT_URL || 'https://support.foundlab.io',
  
  // Social & Community
  GITHUB: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/foundlab',
  LINKEDIN: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com/company/foundlab',
  TWITTER: process.env.NEXT_PUBLIC_TWITTER_URL || 'https://twitter.com/foundlab',
  DISCORD: process.env.NEXT_PUBLIC_DISCORD_URL || 'https://discord.gg/foundlab',
  YOUTUBE_CHANNEL: process.env.NEXT_PUBLIC_YOUTUBE_URL || 'https://youtube.com/@foundlab',
  
  // Product & Legal
  BLOG: process.env.NEXT_PUBLIC_BLOG_URL || 'https://blog.foundlab.io',
  PRICING: process.env.NEXT_PUBLIC_PRICING_URL || '#pricing',
  PRIVACY_POLICY: process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL || '/privacy',
  TERMS_OF_SERVICE: process.env.NEXT_PUBLIC_TERMS_OF_SERVICE_URL || '/terms',
  SECURITY_POLICY: process.env.NEXT_PUBLIC_SECURITY_POLICY_URL || '/security',
  
  // Contact
  CONTACT_EMAIL: 'contact@foundlab.io',
  CONTACT_FORM: process.env.NEXT_PUBLIC_CONTACT_FORM_URL || '/contact',
} as const;

export type LinkKey = keyof typeof LINKS;

/**
 * Validação de URLs
 * @param href - URL a ser validada
 * @returns true se a URL é válida (http/https ou /)
 */
export function isValidLink(href: string | undefined): boolean {
  if (!href) return false;
  if (href === '#') return false;
  return /^(https?:\/\/|\/|\#)/.test(href);
}

/**
 * Obtém um link com fallback seguro
 * @param linkKey - Chave do link em LINKS
 * @param fallback - URL alternativa se o link não estiver válido
 * @returns URL válida ou fallback
 */
export function getLink(linkKey: LinkKey, fallback: string = '#'): string {
  const link = LINKS[linkKey];
  return isValidLink(link as string) ? (link as string) : fallback;
}

/**
 * Abre um link em nova aba (para links externos)
 * @param linkKey - Chave do link em LINKS
 */
export function openLink(linkKey: LinkKey): void {
  const link = getLink(linkKey);
  if (isValidLink(link)) {
    const isExternal = link.startsWith('http');
    if (isExternal) {
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = link;
    }
  }
}

/**
 * Copia um link para a área de transferência
 * @param linkKey - Chave do link em LINKS
 * @returns Promise<boolean> - true se copiado com sucesso
 */
export async function copyLink(linkKey: LinkKey): Promise<boolean> {
  try {
    const link = getLink(linkKey);
    if (isValidLink(link)) {
      await navigator.clipboard.writeText(link);
      return true;
    }
    return false;
  } catch (error) {
    console.error('[v0] Failed to copy link:', error);
    return false;
  }
}

/**
 * Retorna a classe CSS para links desabilitados
 * @param linkKey - Chave do link em LINKS
 * @returns Classe CSS apropriada
 */
export function getLinkClass(linkKey: LinkKey): string {
  const link = getLink(linkKey);
  if (!isValidLink(link)) {
    return 'opacity-50 cursor-not-allowed';
  }
  return '';
}
