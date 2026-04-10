"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslations } from "next-intl";

type UseCaseItem = {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: { value: string; label: string };
};

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const useCases = t.raw("items") as UseCaseItem[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % useCases.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [useCases.length]);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <span className={`inline-flex items-center gap-3 text-sm font-mono text-white/40 mb-6 transition-all duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <span className="w-12 h-px bg-white/20" />
            {t('title')}
          </span>
          <h2 className={`text-4xl lg:text-6xl font-display tracking-tight leading-[0.95] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            {t('subtitle')}
          </h2>
        </div>

        {/* Simple card grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, idx) => (
            <div
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative p-8 border cursor-pointer transition-all duration-300 group ${
                idx === activeIndex 
                  ? "border-[#eca8d6] bg-[#eca8d6]/5 shadow-[0_0_24px_rgba(236,168,214,0.2)]" 
                  : "border-white/10 hover:border-white/30 hover:bg-white/5"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Quote (smaller) */}
              <p className="text-base lg:text-lg font-display leading-relaxed mb-6 text-white line-clamp-3">
                "{useCase.quote}"
              </p>

              {/* Metric highlight */}
              <div className="mb-6 pb-6 border-b border-white/10">
                <span className="text-2xl lg:text-3xl font-display text-[#eca8d6]">{useCase.metric.value}</span>
                <p className="text-xs text-white/50 font-mono mt-2">{useCase.metric.label}</p>
              </div>

              {/* Author info */}
              <div>
                <p className="text-xs lg:text-sm font-medium text-white">{useCase.author}</p>
                <p className="text-xs text-white/50">{useCase.role} — {useCase.company}</p>
              </div>

              {/* Active indicator */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#eca8d6] to-transparent transition-all duration-300 ${
                idx === activeIndex ? "opacity-100" : "opacity-0"
              }`} />
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex gap-2 justify-center mt-12">
          {useCases.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`transition-all duration-300 ${
                idx === activeIndex
                  ? "bg-[#eca8d6] w-8 h-2"
                  : "bg-white/20 w-2 h-2 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
