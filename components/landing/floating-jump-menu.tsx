"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronUp } from "lucide-react";
import { colors, spacing, typography, transitions, borderRadius, zIndex } from "@/lib/design-tokens";

export interface FloatingMenuSection {
  id: string;
  label: string;
  emoji?: string;
}

interface FloatingJumpMenuProps {
  sections?: FloatingMenuSection[];
  showOnMobileOnly?: boolean;
}

/**
 * Floating Action Button Menu Component
 * Mobile-optimized quick navigation with smooth animations
 * Only visible on small screens, collapses when not in use
 */
export function FloatingJumpMenu({
  sections,
  showOnMobileOnly = true,
}: FloatingJumpMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [lastScrollY, setLastScrollY] = useState(0);

  // Default sections
  const defaultSections: FloatingMenuSection[] = [
    { id: "features", label: "Features", emoji: "✨" },
    { id: "how-it-works", label: "Como Funciona", emoji: "⚙️" },
    { id: "infra", label: "Infraestrutura", emoji: "🏗️" },
    { id: "integrations", label: "Integrações", emoji: "🔗" },
    { id: "security", label: "Segurança", emoji: "🔒" },
    { id: "pricing", label: "Preços", emoji: "💰" },
  ];

  const menuSections = sections || defaultSections;

  // Detect scroll direction for show/hide
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show menu when near top or scrolling up
      if (currentScrollY < 100) {
        setIsVisible(true);
        setScrollDirection("up");
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setScrollDirection("up");
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY + 50) {
        // Scrolling down
        setScrollDirection("down");
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close menu when navigating
  const handleNavigate = (sectionId: string) => {
    setIsOpen(false);
    // Give the menu time to animate closed before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  // Scroll to top
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${showOnMobileOnly ? "md:hidden" : ""} fixed bottom-6 right-6 z-50 transition-all duration-300 group`}
        style={{
          width: "56px",
          height: "56px",
          borderRadius: borderRadius.full,
          backgroundColor: colors.accent[600],
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: colors.primary[800],
          fontSize: typography.fontSize.lg,
          fontWeight: typography.fontWeight.bold,
          boxShadow: `0 4px 12px rgba(236, 168, 214, 0.4)`,
          transform: isVisible ? "translateY(0) scale(1)" : "translateY(120px) scale(0.9)",
          pointerEvents: isVisible ? "auto" : "none",
          transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
        }}
        aria-label="Menu de navegação"
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-6 h-6 animate-spin" style={{ animationDuration: "0.3s" }} />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Backdrop when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 md:hidden z-30 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          style={{
            animation: `fadeIn 0.3s ${transitions.timingFunctions.smooth}`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Menu Panel */}
      <div
        className={`fixed bottom-24 right-6 md:hidden z-40 flex flex-col gap-2 transition-all duration-300`}
        style={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transform: isOpen
            ? "translateY(0) scale(1)"
            : "translateY(10px) scale(0.9)",
          transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
        }}
      >
        {/* Menu Items */}
        {menuSections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => handleNavigate(section.id)}
            className="group transition-all duration-300"
            style={{
              padding: `${spacing[3]} ${spacing[4]}`,
              backgroundColor: colors.primary[800],
              border: `1px solid rgba(255, 255, 255, 0.1)`,
              borderRadius: borderRadius.lg,
              color: "white",
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              cursor: "pointer",
              textAlign: "left",
              minWidth: "160px",
              animation: isOpen
                ? `slideInUp 0.4s ${transitions.timingFunctions.springMedium}`
                : "none",
              animationDelay: isOpen ? `${index * 30}ms` : "0ms",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(10px)",
              transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = colors.accent[600];
              (e.currentTarget as HTMLElement).style.color = colors.primary[800];
              (e.currentTarget as HTMLElement).style.transform = "translateX(-4px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[800];
              (e.currentTarget as HTMLElement).style.color = "white";
              (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
            }}
          >
            <span style={{ marginRight: spacing[2] }}>
              {section.emoji}
            </span>
            {section.label}
          </button>
        ))}

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            margin: `${spacing[1]} 0`,
          }}
        />

        {/* Scroll to Top */}
        <button
          onClick={handleScrollToTop}
          className="group transition-all duration-300"
          style={{
            padding: `${spacing[3]} ${spacing[4]}`,
            backgroundColor: colors.primary[800],
            border: `1px solid rgba(255, 255, 255, 0.1)`,
            borderRadius: borderRadius.lg,
            color: colors.accent[600],
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            cursor: "pointer",
            textAlign: "left",
            minWidth: "160px",
            animation: isOpen ? `slideInUp 0.4s ${transitions.timingFunctions.springMedium}` : "none",
            animationDelay: isOpen ? `${menuSections.length * 30}ms` : "0ms",
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "translateY(0)" : "translateY(10px)",
            transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
            display: "flex",
            alignItems: "center",
            gap: spacing[2],
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = colors.accent[600];
            (e.currentTarget as HTMLElement).style.color = colors.primary[800];
            (e.currentTarget as HTMLElement).style.transform = "translateX(-4px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[800];
            (e.currentTarget as HTMLElement).style.color = colors.accent[600];
            (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
          }}
        >
          <ChevronUp className="w-4 h-4" />
          Topo
        </button>
      </div>
    </>
  );
}

export default FloatingJumpMenu;
