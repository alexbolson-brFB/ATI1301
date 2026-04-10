"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useTransition, useState, useEffect } from 'react';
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
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);

  const currentLocale = pathname.split('/')[1] || 'pt';

  const handleLanguageChange = (locale: string) => {
    if (locale === currentLocale) {
      setIsOpen(false);
      return;
    }

    // Preserve scroll position
    setScrollPosition(window.scrollY);

    // Use useTransition for non-blocking navigation
    startTransition(() => {
      const segments = pathname.split('/');
      segments[1] = locale;
      router.push(segments.join('/'));
      setIsOpen(false);
    });
  };

  // Restore scroll position after navigation
  useEffect(() => {
    if (!isPending && scrollPosition > 0) {
      window.scrollTo(0, scrollPosition);
    }
  }, [isPending, scrollPosition]);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className="w-10 h-10"
          disabled={isPending}
          aria-busy={isPending}
        >
          <Globe className={`w-4 h-4 transition-opacity ${isPending ? 'opacity-50' : ''}`} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={currentLocale === lang.code ? 'bg-accent' : ''}
            disabled={isPending}
          >
            {lang.name}
            {isPending && currentLocale !== lang.code && (
              <span className="ml-2 inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
