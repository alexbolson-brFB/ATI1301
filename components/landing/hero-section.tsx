"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslations } from 'next-intl';
import { AsciiScene } from "./ascii-scene";

const words = ["Verify", "Prove", "Attest", "Audit"];

// Animated light overlay effect
function AnimatedLightOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated scanlines */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/5 to-white/0 animate-scan pointer-events-none" />

      {/* Animated neon glow left - pulsing */}
      <div className="absolute -left-1/4 top-1/3 w-2/3 h-96 bg-gradient-to-r from-[#eca8d6]/40 via-[#eca8d6]/20 to-transparent blur-3xl animate-pulse" style={{ animationDuration: '3s' }} />

      {/* Animated neon glow right - pulsing offset */}
      <div className="absolute -right-1/4 bottom-1/4 w-2/3 h-96 bg-gradient-to-l from-[#eca8d6]/30 via-transparent to-transparent blur-3xl animate-pulse" style={{ animationDuration: '3s', animationDelay: '1.5s' }} />

      {/* Edge light rays - diagonal */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#eca8d6]/20 via-transparent to-transparent opacity-0 animate-fadeInOut" />

      {/* Center glow accent */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] blur-3xl pointer-events-none" 
        style={{
          background: 'radial-gradient(circle, rgba(236,168,214,0.3) 0%, rgba(236,168,214,0.1) 40%, transparent 100%)',
          animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      />
    </div>
  );
}

function BlurWord({ word, trigger }: { word: string; trigger: number }) {
  const letters = word.split("");
  const STAGGER = 45;      // ms between each letter
  const DURATION = 500;    // blur+opacity fade duration per letter
  const GRADIENT_HOLD = STAGGER * letters.length + DURATION + 200;

  const [letterStates, setLetterStates] = useState<{ opacity: number; blur: number }[]>(
    letters.map(() => ({ opacity: 0, blur: 20 }))
  );
  const [showGradient, setShowGradient] = useState(true);
  const framesRef = useRef<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // reset
    framesRef.current.forEach(cancelAnimationFrame);
    timersRef.current.forEach(clearTimeout);
    framesRef.current = [];
    timersRef.current = [];

    setLetterStates(letters.map(() => ({ opacity: 0, blur: 20 })));
    setShowGradient(true);

    // stagger each letter
    letters.forEach((_, i) => {
      const t = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setLetterStates(prev => {
            const next = [...prev];
            next[i] = { opacity: eased, blur: 20 * (1 - eased) };
            return next;
          });
          if (progress < 1) {
            const id = requestAnimationFrame(tick);
            framesRef.current.push(id);
          }
        };
        const id = requestAnimationFrame(tick);
        framesRef.current.push(id);
      }, i * STAGGER);
      timersRef.current.push(t);
    });

    // remove gradient once all letters are settled
    const gt = setTimeout(() => setShowGradient(false), GRADIENT_HOLD);
    timersRef.current.push(gt);

    return () => {
      framesRef.current.forEach(cancelAnimationFrame);
      timersRef.current.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  // gradient colours cycling across letter positions - deeptech aesthetic
  const gradientColors = ["#e0e7ff", "#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1"];

  return (
    <>
      {letters.map((char, i) => {
        const colorIndex = (i / Math.max(letters.length - 1, 1)) * (gradientColors.length - 1);
        const lower = Math.floor(colorIndex);
        const upper = Math.min(lower + 1, gradientColors.length - 1);
        const t = colorIndex - lower;

        // lerp hex colours
        const hex2rgb = (hex: string) => {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          return [r, g, b];
        };
        const [r1, g1, b1] = hex2rgb(gradientColors[lower]);
        const [r2, g2, b2] = hex2rgb(gradientColors[upper]);
        const r = Math.round(r1 + (r2 - r1) * t);
        const g = Math.round(g1 + (g2 - g1) * t);
        const b = Math.round(b1 + (b2 - b1) * t);

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: letterStates[i]?.opacity ?? 0,
              filter: `blur(${letterStates[i]?.blur ?? 20}px)`,
              color: showGradient ? `rgb(${r},${g},${b})` : "#e0f2fe",
              transition: "color 0.4s ease",
            }}
          >
            {char}
          </span>
        );
      })}
    </>
  );
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const t = useTranslations("hero");

  const words = [
    t("headline2_verify"),
    t("headline2_prove"),
    t("headline2_attest"),
    t("headline2_audit"),
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-black">
      {/* ASCII torus knot background */}
      <AsciiScene />

      {/* Animated light overlay */}
      <AnimatedLightOverlay />

      {/* Dynamic gradient backdrop — fades ASCII into content */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/70 via-black/50 to-black/30" />
      
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        <div className="lg:max-w-[65%]">
        {/* Eyebrow - removed heavy parallax */}
        <div 
          className={`mb-6 lg:mb-10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-white/60">
            <span className="w-8 h-px bg-white/30" />
            {t('eyebrow')}
          </span>
        </div>
        
        {/* Main headline - BIGGER, BOLDER */}
        <div className="mb-10 lg:mb-12">
          <h1 
            className={`text-left text-[clamp(3rem,9vw,8.5rem)] font-display leading-[0.88] tracking-tighter text-white transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <span className="block">{t('headline1')}</span>
            <span className="block relative">
              <BlurWord word={words[wordIndex]} trigger={wordIndex} />
            </span>
          </h1>
        </div>

        {/* Subheadline - LARGER */}
        <div>
          <p 
            className={`text-xl lg:text-2xl text-white/70 leading-relaxed max-w-xl transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {t('subheadline')}
          </p>
        </div>
        </div>
      </div>
      
      {/* Stats — 3 metrics static */}
      <div 
        className={`absolute bottom-12 left-0 right-0 px-6 lg:px-12 transition-all duration-700 delay-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-start gap-10 lg:gap-20">
          {(t.raw('stats') as any[]).map((stat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="text-3xl lg:text-4xl font-display text-white">{stat.value}</span>
              <span className="text-xs text-white/50 leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}

    </section>
  );
}
