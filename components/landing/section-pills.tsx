"use client";

import { useState, useEffect } from "react";
import { colors, spacing, typography, transitions, borderRadius } from "@/lib/design-tokens";

export interface SectionPill {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface SectionPillsProps {
  sections?: SectionPill[];
  position?: "right" | "left";
  hideOnMobile?: boolean;
}

/**
 * Section Navigation Pills Component
 * Fixed sidebar navigation with quick access to page sections
 * Auto-highlights current section, collapses on mobile
 */
export function SectionPills({
  sections,
  position = "right",
  hideOnMobile = true,
}: SectionPillsProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);

  // Default sections based on common landing page structure
  const defaultSections: SectionPill[] = [
    { id: "features", label: "Features" },
    { id: "how-it-works", label: "Como Funciona" },
    { id: "infra", label: "Infraestrutura" },
    { id: "integrations", label: "Integrações" },
    { id: "security", label: "Segurança" },
    { id: "pricing", label: "Preços" },
  ];

  const pillSections = sections || defaultSections;

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: "0px 0px -50% 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    pillSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pillSections]);

  // Show pills when scrolled past hero
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const positionClass = position === "right" ? "right-4 md:right-8" : "left-4 md:left-8";

  return (
    <nav
      className={`fixed top-1/2 -translate-y-1/2 ${positionClass} z-30 transition-all duration-500 ${
        hideOnMobile ? "hidden md:flex" : "flex"
      } flex-col gap-3 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      aria-label="Seções da página"
      style={{
        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
      }}
    >
      {/* Pills Container */}
      <div
        className="flex flex-col gap-2"
        style={{
          padding: spacing[2],
          backgroundColor: `${colors.primary[800]}cc`, // Semi-transparent
          borderRadius: borderRadius.full,
          border: `1px solid rgba(255, 255, 255, 0.1)`,
          backdropFilter: "blur(10px)",
        }}
      >
        {pillSections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="group relative transition-all duration-300"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: isActive ? "140px" : "32px",
                height: "32px",
                padding: `${spacing[1]} ${spacing[2]}`,
                borderRadius: borderRadius.full,
                backgroundColor: isActive ? colors.accent[600] : "rgba(255, 255, 255, 0.05)",
                border: `1px solid ${isActive ? colors.accent[600] : "rgba(255, 255, 255, 0.1)"}`,
                cursor: "pointer",
                fontSize: typography.fontSize.xs,
                fontWeight: isActive ? typography.fontWeight.semibold : typography.fontWeight.normal,
                color: isActive ? colors.primary[800] : "rgba(255, 255, 255, 0.7)",
                whiteSpace: "nowrap",
                transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
              }}
              title={section.label}
              aria-current={isActive ? "page" : undefined}
            >
              {/* Icon (if provided) */}
              {section.icon && (
                <span className="flex-shrink-0 mr-1">
                  {section.icon}
                </span>
              )}

              {/* Label - visible only when active */}
              {isActive && (
                <span
                  className="ml-1 animate-slide-in-right"
                  style={{
                    animation: `slideInRight 0.3s ${transitions.timingFunctions.springMedium}`,
                  }}
                >
                  {section.label}
                </span>
              )}
            </a>
          );
        })}
      </div>

      {/* Scroll indicator dot - appears when more content below */}
      <div
        className="mx-auto animate-float"
        style={{
          width: "4px",
          height: "4px",
          borderRadius: borderRadius.full,
          backgroundColor: colors.accent[600],
          opacity: isVisible ? 0.5 : 0,
          transition: `opacity ${transitions.durations.normal} ${transitions.timingFunctions.smooth}`,
        }}
        aria-hidden="true"
      />
    </nav>
  );
}

export default SectionPills;
