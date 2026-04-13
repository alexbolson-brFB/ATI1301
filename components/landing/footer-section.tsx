"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { SafeLink } from "@/components/safe-link";
import { LINKS } from "@/lib/links-config";
import type { LinkKey } from "@/lib/links-config";

export function FooterSection() {
  const t = useTranslations("footer");
  const footerLinks = t.raw("links") as Record<string, { name: string; href: string }[]>;
  const socialLinks = t.raw("social") as { name: string; href: string }[];
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <footer className="relative bg-black">
      {/* Panoramic banner image */}
      <div className="relative w-full h-[340px] md:h-[420px] overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2810%29-UnDKstODkIENp5xqTYUEpt0Sm8tNOw.png"
          alt="Bioluminescent landscape"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient fade to black at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        {/* Subtle dark vignette on sides */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Footer content — black background, white text */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="#" className="inline-flex items-center gap-2 mb-6">
                <span className="text-2xl font-display text-white">FoundLab</span>
              </a>

              <p className="text-white/50 leading-relaxed mb-8 max-w-xs text-sm">
                {t('tagline')}
              </p>

              {/* Social Links */}
              <div className="flex gap-6">
                {socialLinks.map((link) => {
                  // Map social names to LinkKeys
                  const linkKeyMap: Record<string, LinkKey> = {
                    'GitHub': 'GITHUB',
                    'LinkedIn': 'LINKEDIN',
                    'Twitter': 'TWITTER',
                    'Discord': 'DISCORD',
                  };
                  const linkKey = linkKeyMap[link.name] as LinkKey | undefined;
                  
                  return (
                    <SafeLink
                      key={link.name}
                      linkKey={linkKey || 'GITHUB'}
                      className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </SafeLink>
                  );
                })}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links], idx) => (
              <div key={title} className={`opacity-0 ${isVisible ? "animate-fade-in-up" : ""}`} style={{ animationDelay: `${idx * 100}ms` }}>
                <h3 className="text-sm font-medium text-white mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link, itemIdx) => {
                    // Map common footer link names to LinkKeys
                    const linkKeyMap: Record<string, LinkKey> = {
                      'Documentação': 'DOCUMENTATION',
                      'Blog': 'BLOG',
                      'Suporte': 'SUPPORT',
                      'Contato': 'CONTACT_FORM',
                      'Privacidade': 'PRIVACY_POLICY',
                      'Termos': 'TERMS_OF_SERVICE',
                      'Segurança': 'SECURITY_POLICY',
                    };
                    const linkKey = linkKeyMap[link.name] as LinkKey | undefined;

                    return (
                      <li key={link.name} className={`opacity-0 ${isVisible ? "animate-fade-in-up" : ""}`} style={{ animationDelay: `${idx * 100 + itemIdx * 40}ms` }}>
                        {linkKey ? (
                          <SafeLink
                            linkKey={linkKey}
                            className="text-sm text-white/40 hover:text-white transition-all duration-300 relative group inline-block"
                          >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                          </SafeLink>
                        ) : (
                          <a
                            href={link.href || '#'}
                            className="text-sm text-white/40 hover:text-white transition-all duration-300 relative group inline-block"
                          >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; 2025 FoundLab. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-4 text-sm text-white/30">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#eca8d6]" />
              Infraestrutura operacional
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
