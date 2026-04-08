"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Ingestão",
    subtitle: "via Reverse Proxy",
    description: "Capturamos dados sensíveis via proxy mTLS seguro, sem acessar seu código-fonte. A Doutrina da Caixa Preta garante: sua propriedade intelectual permanece intocada.",
    code: `// REX Guard Ingestion
const session = await ati.ingest({
  mode: 'ephemeral',
  transport: 'mTLS-reverse-proxy',
  pii: 'dynamic-masking',
  blackbox: true // never access source
})`,
  },
  {
    number: "02",
    title: "Processamento",
    subtitle: "isolado em RAM",
    description: "Execução em containers efêmeros (Cloud Run Gen 2) com zero escrita em disco. Enclaves TEE AMD SEV-SNP garantem que nem o hyperscaler acessa seus dados em processamento.",
    code: `await session.process({
  runtime: 'cloud-run-gen2',
  isolation: 'hardware-tee',
  persistence: 'zero',
  enclave: 'AMD-SEV-SNP'
})`,
  },
  {
    number: "03",
    title: "Aniquilação",
    subtitle: "com geração de prova",
    description: "Dado sensível destruído via SIGKILL + Crypto-Shredding. Um hash criptográfico (DEO) é carimbado no ledger imutável. Prova matemática de conformidade sem o dado original.",
    code: `foundlab.finalize({
  destroy: 'SIGKILL',
  cryptoShred: 'KMS-purge',
  evidence: 'DEO-hash',
  ledger: 'WORM-BigQuery'
})
// Auditável pelo BACEN sem PII`,
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<boolean[]>([false, false, false]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger reveal of steps
          const timers = steps.map((_, i) =>
            setTimeout(() => {
              setRevealedSteps((prev) => {
                const newState = [...prev];
                newState[i] = true;
                return newState;
              });
            }, prefersReducedMotion ? 0 : i * 150)
          );
          return () => timers.forEach(clearTimeout);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[oklch(0.09_0.01_260)] text-white overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header — titre + image cerisier */}
        <div className="relative mb-0 lg:mb-0 grid lg:grid-cols-2 gap-4 lg:gap-12 items-end">
          {/* Titre colonne gauche */}
          <div className="overflow-hidden pb-0 lg:pb-32">
            <div className={`transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-white/40 mb-8">
                <span className="w-12 h-px bg-white/20" />
                Ciclo de Vida Efêmero
              </span>
            </div>
            
            <h2 className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.85] transition-all duration-1000 delay-100 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
            }`}>
              <span className="block">Ingerir.</span>
              <span className="block text-white/30">Processar.</span>
              <span className="block text-white/10">Aniquilar.</span>
            </h2>
          </div>

          {/* Image cerisier — se colle en bas sur les blocs */}
          <div className={`relative h-[320px] lg:h-[640px] overflow-hidden transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tree-uAia6REvB137CQyHFCf0za3O6h2zKO.png"
              alt=""
              aria-hidden="true"
              className="absolute bottom-0 left-0 w-full h-full object-contain object-bottom"
            />
            {/* Fade sur le bord gauche */}
            <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.09_0.01_260)] via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Horizontal Steps Layout with Timeline */}
        <div className="grid lg:grid-cols-3 gap-4 relative">
          {/* Connecting lines - only show if not reduced motion */}
          {!prefersReducedMotion && (
            <svg className="absolute top-0 left-0 w-full h-16 pointer-events-none hidden lg:block" style={{ height: '120px' }}>
              <line x1="16.66%" y1="60" x2="50%" y2="60" stroke="rgba(236,168,214,0.2)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <line x1="50%" y1="60" x2="83.33%" y2="60" stroke="rgba(236,168,214,0.2)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              {/* Animated connector */}
              {isVisible && (
                <>
                  <line x1="16.66%" y1="60" x2="50%" y2="60" stroke="rgba(236,168,214,0.6)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="1000" className="animate-stroke-draw" style={{ animationDelay: '0.3s' }} />
                  <line x1="50%" y1="60" x2="83.33%" y2="60" stroke="rgba(236,168,214,0.6)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="1000" className="animate-stroke-draw" style={{ animationDelay: '0.9s' }} />
                </>
              )}
            </svg>
          )}

          {steps.map((step, index) => (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`relative text-left p-8 lg:p-12 border transition-all duration-500 ${
                revealedSteps[index] ? "animate-step-slide-in-up" : "opacity-0"
              } ${
                activeStep === index 
                  ? "bg-[#000000] border-[#eca8d6]/60 shadow-[0_0_30px_rgba(236,168,214,0.15)]" 
                  : "bg-[#000000] border-white/25 hover:border-white/50"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Step number with pulse ring and animated line */}
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                  {!prefersReducedMotion && activeStep === index && (
                    <div className="absolute inset-0 animate-pulse-ring rounded-full" style={{ width: '56px', height: '56px' }} />
                  )}
                  <span className={`text-4xl font-display transition-colors duration-300 relative ${
                    activeStep === index ? "text-[#eca8d6]" : "text-white/20"
                  }`}>
                    {step.number}
                  </span>
                </div>
                <div className="flex-1 h-px bg-white/10 overflow-hidden">
                  {activeStep === index && (
                    <div className="h-full bg-[#eca8d6]/50 animate-expand-width" />
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className={`text-3xl lg:text-4xl font-display mb-2 transition-all duration-300 ${
                activeStep === index ? "translate-x-1" : ""
              }`}>
                {step.title}
              </h3>
              <span className="text-xl text-white/40 font-display block mb-6">
                {step.subtitle}
              </span>

              {/* Description */}
              <p className={`text-white/60 leading-relaxed transition-all duration-300 ${
                activeStep === index ? "opacity-100" : "opacity-60"
              }`}>
                {step.description}
              </p>

              {/* Active indicator bottom bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#eca8d6] to-transparent transition-all duration-500 origin-left ${
                activeStep === index ? "scale-x-100" : "scale-x-0"
              }`} />
            </button>
          ))}
        </div>

        {/* Code Preview - Large terminal */}
        
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 6s linear forwards;
        }
      `}</style>
    </section>
  );
}
