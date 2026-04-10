"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Shield, Building2, FileSearch } from "lucide-react";

type UseCaseItem = {
  sector: string;
  title: string;
  description: string;
  compliance: string[];
};

const ICONS = [Shield, Building2, FileSearch] as const;

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const items = t.raw("items") as UseCaseItem[];
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-background overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, oklch(0.94 0.005 90) 1px, transparent 1px),
                            linear-gradient(to bottom, oklch(0.94 0.005 90) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <span
            className={`inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-8 h-px bg-border" />
            {t("eyebrow")}
          </span>

          <h2
            className={`text-5xl lg:text-7xl font-display tracking-tight leading-[0.9] mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {t("title")}{" "}
            <span className="text-muted-foreground">{t("titleAccent")}</span>
          </h2>

          <p
            className={`text-lg text-muted-foreground max-w-2xl transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {t("description")}
          </p>
        </div>

        {/* Use case cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={idx}
                className={`group relative border border-border bg-card p-8 transition-all duration-700 hover:border-foreground/20 hover:bg-secondary ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                {/* Top accent line on hover */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-indigo-500/0 via-indigo-500/60 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon + sector */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 border border-border flex items-center justify-center shrink-0 group-hover:border-foreground/20 transition-colors">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    {item.sector}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-display text-foreground mb-4 leading-tight">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {item.description}
                </p>

                {/* Compliance badges */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {item.compliance.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-muted-foreground border border-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Partner + Company bar */}
        <div
          className={`border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-indigo-400" />
            <span className="font-mono text-xs text-muted-foreground">
              {t("partnerBadge")}
            </span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {t("founded")}
          </span>
        </div>
      </div>
    </section>
  );
}
