"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

// Floating dot particles visualization
function ParticleVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    // Generate stable particle positions
    const COUNT = 70;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const seed = i * 1.618;
      return {
        bx: ((seed * 127.1) % 1),
        by: ((seed * 311.7) % 1),
        phase: seed * Math.PI * 2,
        speed: 0.4 + (seed % 0.4),
        radius: 1.2 + (seed % 2.2),
      };
    });

    let time = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach((p) => {
        const flowX = Math.sin(time * p.speed * 0.4 + p.phase) * 38;
        const flowY = Math.cos(time * p.speed * 0.3 + p.phase * 0.7) * 24;

        const bx = p.bx * w;
        const by = p.by * h;
        const dx = p.bx - mx;
        const dy = p.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist * 2.8);

        const x = bx + flowX + influence * Math.cos(time + p.phase) * 36;
        const y = by + flowY + influence * Math.sin(time + p.phase) * 36;

        const pulse = Math.sin(time * p.speed + p.phase) * 0.5 + 0.5;
        const alpha = 0.08 + pulse * 0.18 + influence * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, p.radius + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      time += 0.016;
      frameRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-auto"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export function FeaturesSection() {
  const t = useTranslations("features");
  const features = t.raw("items") as { number: string; title: string; description: string; stats: { value: string; label: string } }[];
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [tiltStates, setTiltStates] = useState<{ x: number; y: number }[]>(features.map(() => ({ x: 0, y: 0 })));
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - centerY) / centerY) * 8;
    const rotateY = ((centerX - x) / centerX) * 8;

    setTiltStates((prev) => {
      const newStates = [...prev];
      newStates[index] = { x: rotateX, y: rotateY };
      return newStates;
    });
  };

  const handleCardMouseLeave = (index: number) => {
    setTiltStates((prev) => {
      const newStates = [...prev];
      newStates[index] = { x: 0, y: 0 };
      return newStates;
    });
  };

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header - Full width with diagonal layout */}
        <div className="relative mb-24 lg:mb-32">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-xs lg:text-sm font-mono text-muted-foreground mb-6 lg:mb-8">
                <span className="w-12 h-px bg-foreground/30" />
                {t('eyebrow')}
              </span>
              <h2
                className={`text-5xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                {t('title')}
                <br />
                <span className="text-muted-foreground">{t('titleAccent')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-4">
              <p className={`text-base lg:text-lg text-muted-foreground leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}>
                {t('description')}
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout - 4 pilares */}
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
          {features.map((feature, index) => {
            const tilt = tiltStates[index] || { x: 0, y: 0 };
            return (
              <div 
                key={feature.number}
                ref={(el) => { cardsRef.current[index] = el; }}
                className={`relative bg-black border border-foreground/10 p-8 lg:p-10 overflow-hidden group transition-all duration-700 cursor-pointer card-3d ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                } hover:border-foreground/30`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(30px)`,
                  transformStyle: "preserve-3d" as any,
                }}
                onMouseMove={(e) => handleCardMouseMove(e, index)}
                onMouseLeave={() => handleCardMouseLeave(index)}
                onMouseEnter={() => setActiveFeature(index)}
              >
                {/* Subtle particle effect on first card */}
                {index === 0 && <ParticleVisualization />}
                
                {/* Enhanced glow background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#eca8d6]/10 via-transparent to-transparent" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-mono text-xs lg:text-sm text-[#eca8d6]">{feature.number}</span>
                    <div className="flex-1 h-px bg-foreground/10 group-hover:bg-[#eca8d6]/30 transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-xl lg:text-2xl font-display mb-3 group-hover:translate-x-1 transition-transform duration-500">
                    {feature.title}
                  </h3>
                  
                  <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-6 min-h-[60px]">
                    {feature.description}
                  </p>
                  
                  <div className="pt-5 border-t border-foreground/10 group-hover:border-[#eca8d6]/30 transition-colors duration-300">
                    <span className="text-3xl lg:text-4xl font-display text-[#eca8d6]">{feature.stats.value}</span>
                    <span className="block text-xs text-muted-foreground font-mono mt-2 uppercase tracking-wider">{feature.stats.label}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
