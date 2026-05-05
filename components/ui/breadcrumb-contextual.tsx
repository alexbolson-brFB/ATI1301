"use client";

import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { SafeLink } from "@/components/safe-link";
import { type LinkKey } from "@/lib/links-config";
import { colors, spacing, typography, transitions, borderRadius } from "@/lib/design-tokens";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  linkKey?: LinkKey;
}

interface BreadcrumbContextualProps {
  items?: BreadcrumbItem[];
  showHome?: boolean;
  className?: string;
}

/**
 * Contextual Breadcrumb Component
 * Automatically tracks current section via URL hash or scroll position
 * Supports SafeLink for dynamic link management
 */
export function BreadcrumbContextual({
  items,
  showHome = true,
  className = "",
}: BreadcrumbContextualProps) {
  const [currentSection, setCurrentSection] = useState<string>("home");
  const [isVisible, setIsVisible] = useState(false);

  // Auto-detect current section from hash or scroll
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      setCurrentSection(hash || "home");
    };

    const handleScroll = () => {
      // Show breadcrumb when scrolled past hero
      setIsVisible(window.scrollY > 100);

      // Auto-detect section from IntersectionObserver
      const sections = document.querySelectorAll("[data-section]");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          const sectionId = section.getAttribute("data-section") || "home";
          setCurrentSection(sectionId);
        }
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll);

    // Initial check
    handleHashChange();
    handleScroll();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Default breadcrumb items based on page sections
  const defaultItems: BreadcrumbItem[] = [
    { label: "Início", href: "#" },
    { label: "Features", href: "#features" },
    { label: "Como Funciona", href: "#how-it-works" },
    { label: "Infraestrutura", href: "#infra" },
    { label: "Integrações", href: "#integrations" },
    { label: "Segurança", href: "#security" },
    { label: "Preços", href: "#pricing" },
  ];

  const breadcrumbItems = items || defaultItems;
  const displayItems = showHome
    ? breadcrumbItems
    : breadcrumbItems.slice(1);

  // Find current breadcrumb
  const currentBreadcrumbIndex = displayItems.findIndex(
    (item) =>
      item.href === `#${currentSection}` ||
      item.label.toLowerCase() === currentSection.toLowerCase()
  );

  return (
    <nav
      aria-label="Breadcrumb"
      className={`fixed top-20 left-4 right-4 md:left-8 md:right-8 z-40 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
      } ${className}`}
      style={{
        backgroundColor: colors.primary[800],
        borderRadius: borderRadius.lg,
        border: `1px solid rgba(255, 255, 255, 0.1)`,
        padding: `${spacing[2]} ${spacing[4]}`,
        backdropFilter: "blur(10px)",
        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
      }}
    >
      <div className="flex items-center gap-1 overflow-x-auto">
        {displayItems.map((item, index) => {
          const isActive = index === currentBreadcrumbIndex;
          const isCurrent = index === displayItems.length - 1;

          return (
            <div key={`${item.label}-${index}`} className="flex items-center gap-1">
              {/* Breadcrumb Item */}
              {item.href && item.linkKey ? (
                // Use SafeLink for dynamic links
                <SafeLink
                  linkKey={item.linkKey}
                  className="transition-all duration-300 whitespace-nowrap"
                  style={{
                    fontSize: typography.fontSize.xs,
                    color: isActive || isCurrent ? colors.accent[600] : "rgba(255, 255, 255, 0.6)",
                    fontWeight: isActive ? typography.fontWeight.semibold : typography.fontWeight.normal,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </SafeLink>
              ) : (
                // Regular anchor for hash navigation
                <a
                  href={item.href || "#"}
                  className="transition-all duration-300 whitespace-nowrap hover:text-white"
                  style={{
                    fontSize: typography.fontSize.xs,
                    color: isActive || isCurrent ? colors.accent[600] : "rgba(255, 255, 255, 0.6)",
                    fontWeight: isActive ? typography.fontWeight.semibold : typography.fontWeight.normal,
                    textDecoration: "none",
                  }}
                  onClick={(e) => {
                    if (!item.href) e.preventDefault();
                  }}
                >
                  {item.label}
                </a>
              )}

              {/* Divider - except for last item */}
              {index < displayItems.length - 1 && (
                <ChevronRight
                  className="w-3 h-3 flex-shrink-0 transition-colors duration-300"
                  style={{ color: "rgba(255, 255, 255, 0.3)" }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Progress indicator */}
      {currentBreadcrumbIndex >= 0 && (
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r transition-all duration-500"
          style={{
            background: `linear-gradient(to right, ${colors.accent[600]}, ${colors.cyan[600]})`,
            width: `${((currentBreadcrumbIndex + 1) / displayItems.length) * 100}%`,
            borderRadius: borderRadius.full,
          }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}

export default BreadcrumbContextual;
