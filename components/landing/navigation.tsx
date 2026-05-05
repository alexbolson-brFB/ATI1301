"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SafeLink, SafeLinkButton } from "@/components/safe-link";
import { colors, spacing, typography, transitions, borderRadius } from "@/lib/design-tokens";

const navLinksHrefs = [
  { key: "protocol", href: "#features" },
  { key: "architecture", href: "#how-it-works" },
  { key: "infrastructure", href: "#infra" },
  { key: "ecosystem", href: "#integrations" },
  { key: "security", href: "#security" },
];

export function Navigation() {
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navLinksHrefs.forEach((link) => {
      const sectionId = link.href.slice(1);
      const element = document.getElementById(sectionId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled 
          ? "top-4 left-4 right-4" 
          : "top-0 left-0 right-0"
      }`}
      style={{
        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
      }}
    >
      <nav 
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "max-w-[1200px]"
            : "max-w-[1400px]"
        }`}
        style={{
          backgroundColor: isScrolled || isMobileMenuOpen 
            ? `${colors.primary[800]}cc` 
            : "transparent",
          backdropFilter: isScrolled || isMobileMenuOpen ? "blur(10px)" : "none",
          border: isScrolled || isMobileMenuOpen 
            ? `1px solid rgba(255, 255, 255, 0.1)` 
            : "none",
          borderRadius: isScrolled || isMobileMenuOpen ? borderRadius['2xl'] : "0px",
          boxShadow: isScrolled || isMobileMenuOpen ? "0 8px 24px rgba(0, 0, 0, 0.15)" : "none",
          transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
        }}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a 
            href="#" 
            className="flex items-center gap-2 group hover:opacity-80"
            style={{
              transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
            }}
          >
            <span 
              style={{
                fontFamily: typography.fontFamily.sans,
                fontWeight: typography.fontWeight.bold,
                letterSpacing: typography.letterSpacing.wide,
                fontSize: isScrolled ? typography.fontSize.xl : typography.fontSize['2xl'],
                color: isScrolled ? colors.primary[700] : colors.neutral.white,
                transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
              }}
            >
              FoundLab
            </span>
            <span 
              style={{
                fontFamily: typography.fontFamily.mono,
                fontSize: isScrolled ? "10px" : "12px",
                color: isScrolled ? "rgba(255, 255, 255, 0.5)" : "rgba(255, 255, 255, 0.6)",
                marginTop: isScrolled ? "2px" : "4px",
                transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
              }}
            >
              TM
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinksHrefs.map((link) => {
              const isLinkActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.key}
                  href={link.href}
                  className="group relative transition-colors duration-300"
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: isLinkActive 
                      ? (isScrolled ? colors.primary[700] : colors.neutral.white)
                      : (isScrolled ? "rgba(255, 255, 255, 0.7)" : "rgba(255, 255, 255, 0.7)"),
                    fontWeight: isLinkActive ? typography.fontWeight.semibold : typography.fontWeight.normal,
                    transition: `color ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                  }}
                >
                  {t(link.key)}
                  <span 
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                    style={{
                      width: isLinkActive || false ? "100%" : "0px",
                      backgroundColor: isScrolled ? colors.primary[700] : colors.neutral.white,
                      transition: `width ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
                    }}
                    onMouseEnter={(e) => {
                      if (!isLinkActive) {
                        (e.currentTarget as HTMLElement).style.width = "100%";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isLinkActive) {
                        (e.currentTarget as HTMLElement).style.width = "0px";
                      }
                    }}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <SafeLink
              linkKey="SIGN_IN"
              className={`transition-all duration-500 ${isScrolled ? "text-xs text-foreground/70 hover:text-foreground" : "text-sm text-white/70 hover:text-white"}`}
            >
              Sign in
            </SafeLink>
            <LanguageSwitcher />
            <SafeLinkButton
              linkKey="DEPLOYMENT_GCP"
              variant="primary"
              size="sm"
              className={`rounded-full transition-all duration-500 ${isScrolled ? "bg-foreground hover:bg-foreground/90 text-background px-4 h-8 text-xs" : "bg-white hover:bg-white/90 text-black px-6"}`}
            >
              Deploy via GCP
            </SafeLinkButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors duration-500 ${isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

      </nav>
      
      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            {navLinksHrefs.map((link, i) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-5xl font-display text-foreground hover:text-muted-foreground transition-all duration-500 ${
                  isMobileMenuOpen 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
              >
                {t(link.key)}
              </a>
            ))}
          </div>
          
          {/* Bottom CTAs */}
          <div className={`flex gap-4 items-center pt-8 border-t border-foreground/10 transition-all duration-500 ${
            isMobileMenuOpen 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
          >
            <SafeLinkButton
              linkKey="SIGN_IN"
              variant="outline"
              className="flex-1 rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign in
            </SafeLinkButton>
            <LanguageSwitcher />
            <SafeLinkButton
              linkKey="DEPLOYMENT_GCP"
              variant="primary"
              className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Deploy via GCP
            </SafeLinkButton>
          </div>
        </div>
      </div>
    </header>
  );
}
