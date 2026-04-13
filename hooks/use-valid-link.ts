'use client';

import { useCallback } from 'react';
import { 
  getLink, 
  isValidLink, 
  copyLink as libCopyLink, 
  openLink as libOpenLink,
  type LinkKey 
} from '@/lib/links-config';

export interface UseValidLinkReturn {
  href: string;
  isValid: boolean;
  isExternal: boolean;
  openLink: () => void;
  copyLink: () => Promise<boolean>;
}

/**
 * Hook para gerenciar links com validação automática
 * @param linkKey - Chave do link em LINKS config
 * @param fallback - URL alternativa se o link não estiver válido
 * @returns Objeto com href, validação e funções utilitárias
 */
export function useValidLink(
  linkKey: LinkKey,
  fallback: string = '#'
): UseValidLinkReturn {
  const href = getLink(linkKey, fallback);
  const isValid = isValidLink(href);
  const isExternal = href.startsWith('http');

  const openLink = useCallback(() => {
    libOpenLink(linkKey);
  }, [linkKey]);

  const copyLink = useCallback(async () => {
    return await libCopyLink(linkKey);
  }, [linkKey]);

  return {
    href,
    isValid,
    isExternal,
    openLink,
    copyLink,
  };
}
