"use client";

import { usePathname } from 'next/navigation';
import { useTransition, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

const languages = [
  { code: 'pt', name: 'Português' },
  { code: 'en', name: 'English' },
];

export function LanguageSwitcher() {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const currentLocale = pathname.split('/')[1] || 'pt';

  // Store scroll position in sessionStorage for reliable restoration
  const handleLanguageChange = (locale: string) => {
    if (locale === currentLocale) {
      setIsOpen(false);
      return;
    }

    // Debounce to prevent rapid clicks
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Save scroll position to sessionStorage (survives navigation)
    try {
      sessionStorage.setItem('scrollPos', String(window.scrollY));
    } catch (e) {
      // Handle cases where sessionStorage is unavailable
    }

    debounceRef.current = setTimeout(() => {
      startTransition(() => {
        setIsOpen(false);
      });
    }, 100);
  };

  // Restore scroll position after navigation
  useEffect(() => {
    if (!isPending) {
      const timeoutId = setTimeout(() => {
        try {
          const savedPos = sessionStorage.getItem('scrollPos');
          if (savedPos) {
            const pos = parseInt(savedPos, 10);
            window.scrollTo({
              top: pos,
              left: 0,
              behavior: 'auto',
            });
            sessionStorage.removeItem('scrollPos');
          }
        } catch (e) {
          // Handle cases where sessionStorage is unavailable
        }
      }, 50);

      return () => clearTimeout(timeoutId);
    }
  }, [isPending]);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const createNewPath = (locale: string) => {
    const segments = pathname.split('/');
    segments[1] = locale;
    return segments.join('/');
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className="w-10 h-10"
          disabled={isPending}
          aria-busy={isPending}
          aria-label="Trocar idioma / Change language"
        >
          <Globe className={`w-4 h-4 transition-opacity duration-200 ${isPending ? 'opacity-50' : ''}`} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem key={lang.code} asChild disabled={isPending}>
            <Link
              href={createNewPath(lang.code)}
              onClick={() => handleLanguageChange(lang.code)}
              className={`cursor-pointer flex items-center justify-between ${
                currentLocale === lang.code ? 'bg-accent' : ''
              } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span>{lang.name}</span>
              {isPending && currentLocale !== lang.code && (
                <span className="ml-2 inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
