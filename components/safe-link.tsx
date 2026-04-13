'use client';

import React, { ReactNode } from 'react';
import { useValidLink, type UseValidLinkReturn } from '@/hooks/use-valid-link';
import { type LinkKey, isValidLink } from '@/lib/links-config';

interface SafeLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  linkKey: LinkKey;
  children: ReactNode;
  fallback?: string;
  showDisabled?: boolean;
  onInvalidLink?: () => void;
}

/**
 * Componente para links seguros com validação automática
 * - Valida se o link é válido antes de renderizar
 * - Abre links externos em nova aba
 * - Mostra estado visual para links inválidos
 * - Suporta fallback
 */
export const SafeLink = React.forwardRef<HTMLAnchorElement, SafeLinkProps>(
  (
    {
      linkKey,
      children,
      fallback = '#',
      showDisabled = true,
      onInvalidLink,
      className = '',
      ...props
    },
    ref
  ) => {
    const { href, isValid, isExternal } = useValidLink(linkKey, fallback);

    React.useEffect(() => {
      if (!isValid && onInvalidLink) {
        onInvalidLink();
      }
    }, [isValid, onInvalidLink]);

    const finalClassName = `${className} ${
      showDisabled && !isValid ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
    }`.trim();

    const linkProps = isExternal
      ? {
          target: '_blank',
          rel: 'noopener noreferrer',
        }
      : {};

    return (
      <a
        ref={ref}
        href={href}
        className={finalClassName}
        {...linkProps}
        {...props}
      >
        {children}
      </a>
    );
  }
);

SafeLink.displayName = 'SafeLink';

/**
 * Button-style wrapper para links seguros
 * Útil para CTAs que parecem botões mas são links
 */
interface SafeLinkButtonProps extends SafeLinkProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const SafeLinkButton = React.forwardRef<HTMLAnchorElement, SafeLinkButtonProps>(
  (
    {
      linkKey,
      variant = 'primary',
      size = 'md',
      className = '',
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary: 'bg-foreground text-background hover:bg-foreground/90',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
      outline: 'border border-foreground/20 text-foreground hover:border-foreground/60',
    };

    const sizeStyles = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const buttonClassName = `
      inline-flex items-center justify-center rounded-full
      font-medium transition-all duration-300
      disabled:opacity-50 disabled:cursor-not-allowed
      ${variantStyles[variant]}
      ${sizeStyles[size]}
      ${className}
    `.trim();

    return (
      <SafeLink
        ref={ref}
        linkKey={linkKey}
        className={buttonClassName}
        {...props}
      />
    );
  }
);

SafeLinkButton.displayName = 'SafeLinkButton';
