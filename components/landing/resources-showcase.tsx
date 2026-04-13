"use client";

import { ResourceGrid } from "./resource-grid";
import { InteractiveTimeline, TimelineItem } from "./interactive-timeline";
import { getPresetResources } from "@/lib/resource-registry";
import { colors, spacing } from "@/lib/design-tokens";
import { Zap, Shield, Rocket } from "lucide-react";

/**
 * ResourcesShowcase Component
 * Complete example of ResourceGrid + InteractiveTimeline integration
 * Ready to use on the landing page
 */
export function ResourcesShowcase() {
  const featuredResources = getPresetResources("topFeatured");

  const roadmapItems: TimelineItem[] = [
    {
      id: "q1-2026",
      quarter: "Q1",
      year: 2026,
      title: "Foundation & Security Audit",
      description: "Core infrastructure security audit, compliance frameworks, and baseline performance metrics.",
      status: "completed",
      features: [
        "Security audit completado",
        "Compliance framework implementado",
        "Performance baseline estabelecido",
        "Documentação técnica completa",
      ],
      icon: <Shield className="w-5 h-5" />,
    },
    {
      id: "q2-2026",
      quarter: "Q2",
      year: 2026,
      title: "Advanced Navigation & Responsive Design",
      description: "Multi-layer navigation system, breadcrumbs, section pills, and mobile optimization.",
      status: "in-progress",
      features: [
        "Breadcrumb contextual implementado",
        "Section pills navigation em progresso",
        "Floating jump menu para mobile",
        "Responsive em todos breakpoints",
      ],
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: "q3-2026",
      quarter: "Q3",
      year: 2026,
      title: "Innovation Components & Resource System",
      description: "Resource registry, cards, grid with filtering, timeline, and visual indicators.",
      status: "in-progress",
      features: [
        "Resource registry system",
        "ResourceCard component",
        "ResourceGrid com filtros",
        "Interactive timeline roadmap",
      ],
      icon: <Rocket className="w-5 h-5" />,
    },
    {
      id: "q4-2026",
      quarter: "Q4",
      year: 2026,
      title: "Performance & Optimization",
      description: "Code splitting, lazy loading, image optimization, and performance monitoring.",
      status: "planned",
      features: [
        "Image optimization & CDN",
        "Code splitting & lazy loading",
        "Web Vitals monitoring",
        "Performance benchmarking",
      ],
      icon: <Zap className="w-5 h-5" />,
    },
  ];

  return (
    <div style={{ backgroundColor: colors.primary[900] }}>
      {/* Resources Section */}
      <ResourceGrid
        resources={featuredResources}
        title="Recursos de Aprendizado"
        subtitle="Whitepapers, guias, vídeos, e case studies para ajudar você a dominar FoundLab"
        showFilters={true}
        showSearch={true}
        maxColumns={3}
        itemsPerPage={6}
      />

      {/* Roadmap Section */}
      <section style={{ paddingBottom: spacing[8], backgroundColor: colors.primary[900] }}>
        <InteractiveTimeline
          items={roadmapItems}
          title="Nosso Roadmap"
          subtitle="Veja o que já foi entregue e o que vem pela frente"
          orientation="vertical"
        />
      </section>

      {/* Horizontal Timeline (Alternate) */}
      <section
        style={{
          padding: `${spacing[8]} 0`,
          backgroundColor: colors.primary[800],
          borderTop: `1px solid rgba(255, 255, 255, 0.1)`,
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: `0 ${spacing[4]}` }}>
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "bold",
              color: "white",
              marginBottom: spacing[6],
              textAlign: "center",
            }}
          >
            Linha do Tempo - Vista Compacta
          </h2>
          <InteractiveTimeline
            items={roadmapItems.slice(0, 3)}
            orientation="horizontal"
          />
        </div>
      </section>
    </div>
  );
}

export default ResourcesShowcase;
