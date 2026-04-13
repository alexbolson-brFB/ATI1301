"use client";

import { useState } from "react";
import { Award, CheckCircle, Shield, Zap } from "lucide-react";
import {
  colors,
  spacing,
  typography,
  transitions,
  borderRadius,
} from "@/lib/design-tokens";

export interface TrustBadge {
  id: string;
  icon: React.ReactNode;
  label: string;
  tooltip?: string;
  color?: string;
}

export interface TrustMetric {
  id: string;
  value: string | number;
  label: string;
  suffix?: string;
  icon?: React.ReactNode;
  animated?: boolean;
}

interface TrustIndicatorsProps {
  badges?: TrustBadge[];
  metrics?: TrustMetric[];
  title?: string;
  subtitle?: string;
  layout?: "compact" | "expanded";
  className?: string;
}

const DefaultBadges: TrustBadge[] = [
  {
    id: "soc2",
    icon: <Shield className="w-5 h-5" />,
    label: "SOC 2 Type II",
    tooltip: "Certificação de segurança e conformidade",
    color: colors.semantic.error,
  },
  {
    id: "iso27001",
    icon: <Award className="w-5 h-5" />,
    label: "ISO 27001",
    tooltip: "Certificação de gestão de segurança da informação",
    color: colors.semantic.success,
  },
  {
    id: "gdpr",
    icon: <CheckCircle className="w-5 h-5" />,
    label: "GDPR",
    tooltip: "Em conformidade com regulamentações de privacidade",
    color: colors.accent[600],
  },
  {
    id: "https",
    icon: <Zap className="w-5 h-5" />,
    label: "HTTPS/TLS 1.3",
    tooltip: "Criptografia end-to-end em todas comunicações",
    color: colors.semantic.info,
  },
];

const DefaultMetrics: TrustMetric[] = [
  {
    id: "uptime",
    value: "99.99",
    label: "Uptime",
    suffix: "%",
    icon: <Shield className="w-4 h-4" />,
    animated: true,
  },
  {
    id: "users",
    value: "50K+",
    label: "Usuários Ativos",
    icon: <Award className="w-4 h-4" />,
    animated: true,
  },
  {
    id: "response",
    value: "<50ms",
    label: "Tempo de Resposta",
    icon: <Zap className="w-4 h-4" />,
    animated: false,
  },
];

/**
 * TrustIndicators Component
 * Displays security badges, certifications, and trust metrics
 * Supports tooltips and animated counters
 */
export function TrustIndicators({
  badges = DefaultBadges,
  metrics = DefaultMetrics,
  title = "Confiança & Segurança",
  subtitle = "Certificações e métricas que você pode contar",
  layout = "expanded",
  className = "",
}: TrustIndicatorsProps) {
  const [hoveredBadgeId, setHoveredBadgeId] = useState<string | null>(null);

  return (
    <section
      style={{
        padding: layout === "compact" ? `${spacing[6]} 0` : `${spacing[8]} 0`,
      }}
      className={className}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: `0 ${spacing[4]}`,
        }}
      >
        {/* Header */}
        {layout === "expanded" && (
          <div style={{ marginBottom: spacing[8], textAlign: "center" }}>
            <h2
              style={{
                fontSize: typography.fontSize["3xl"],
                fontWeight: typography.fontWeight.bold,
                color: colors.neutral.white,
                marginBottom: spacing[2],
              }}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                style={{
                  fontSize: typography.fontSize.lg,
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Main Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: layout === "compact" ? "1fr" : "1fr 1fr",
            gap: spacing[6],
            md: { gridTemplateColumns: "1fr" },
          }}
        >
          {/* Badges Section */}
          <div>
            {layout === "expanded" && (
              <h3
                style={{
                  fontSize: typography.fontSize.lg,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral.white,
                  marginBottom: spacing[4],
                  textTransform: "uppercase",
                  letterSpacing: typography.letterSpacing.wide,
                }}
              >
                Certificações
              </h3>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  layout === "compact"
                    ? `repeat(auto-fit, minmax(120px, 1fr))`
                    : `repeat(2, 1fr)`,
                gap: spacing[4],
              }}
            >
              {badges.map((badge) => {
                const isHovered = hoveredBadgeId === badge.id;
                const badgeColor = badge.color || colors.accent[600];

                return (
                  <div
                    key={badge.id}
                    style={{
                      position: "relative",
                    }}
                    onMouseEnter={() => setHoveredBadgeId(badge.id)}
                    onMouseLeave={() => setHoveredBadgeId(null)}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: spacing[3],
                        padding: spacing[4],
                        backgroundColor: colors.primary[800],
                        border: `2px solid ${badgeColor}40`,
                        borderRadius: borderRadius.lg,
                        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
                        transform: isHovered ? "translateY(-8px) scale(1.05)" : "translateY(0) scale(1)",
                        boxShadow: isHovered
                          ? `0 12px 24px ${badgeColor}20`
                          : "0 2px 8px rgba(0, 0, 0, 0.1)",
                        cursor: badge.tooltip ? "help" : "default",
                      }}
                    >
                      {/* Icon */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "48px",
                          height: "48px",
                          borderRadius: borderRadius.lg,
                          backgroundColor: `${badgeColor}15`,
                          color: badgeColor,
                          transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
                          transform: isHovered ? "scale(1.1)" : "scale(1)",
                        }}
                      >
                        {badge.icon}
                      </div>

                      {/* Label */}
                      <div
                        style={{
                          fontSize: typography.fontSize.sm,
                          fontWeight: typography.fontWeight.semibold,
                          color: colors.neutral.white,
                          textAlign: "center",
                          lineHeight: typography.lineHeight.snug,
                        }}
                      >
                        {badge.label}
                      </div>
                    </div>

                    {/* Tooltip */}
                    {badge.tooltip && isHovered && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: "100%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          marginBottom: spacing[2],
                          padding: `${spacing[2]} ${spacing[3]}`,
                          backgroundColor: colors.primary[900],
                          border: `1px solid ${badgeColor}60`,
                          borderRadius: borderRadius.md,
                          fontSize: typography.fontSize.xs,
                          color: colors.neutral.white,
                          whiteSpace: "nowrap",
                          zIndex: 10,
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
                          animation: `slideUp 0.3s ${transitions.timingFunctions.springMedium}`,
                        }}
                      >
                        {badge.tooltip}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Metrics Section */}
          <div>
            {layout === "expanded" && (
              <h3
                style={{
                  fontSize: typography.fontSize.lg,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral.white,
                  marginBottom: spacing[4],
                  textTransform: "uppercase",
                  letterSpacing: typography.letterSpacing.wide,
                }}
              >
                Métricas
              </h3>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  layout === "compact"
                    ? `repeat(auto-fit, minmax(140px, 1fr))`
                    : `1fr`,
                gap: spacing[4],
              }}
            >
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  style={{
                    padding: spacing[4],
                    backgroundColor: colors.primary[800],
                    border: `1px solid ${colors.accent[600]}40`,
                    borderRadius: borderRadius.lg,
                    textAlign: "center",
                    transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      colors.primary[700];
                    (e.currentTarget as HTMLElement).style.borderColor =
                      colors.accent[600];
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      colors.primary[800];
                    (e.currentTarget as HTMLElement).style.borderColor =
                      `${colors.accent[600]}40`;
                  }}
                >
                  {/* Icon */}
                  {metric.icon && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: spacing[2],
                        color: colors.accent[600],
                      }}
                    >
                      {metric.icon}
                    </div>
                  )}

                  {/* Value */}
                  <div
                    style={{
                      fontSize: typography.fontSize["2xl"],
                      fontWeight: typography.fontWeight.bold,
                      color: colors.accent[600],
                      marginBottom: spacing[1],
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {metric.value}
                    {metric.suffix && (
                      <span
                        style={{
                          fontSize: typography.fontSize.lg,
                          marginLeft: "2px",
                        }}
                      >
                        {metric.suffix}
                      </span>
                    )}
                  </div>

                  {/* Label */}
                  <div
                    style={{
                      fontSize: typography.fontSize.sm,
                      color: "rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Trust Statement */}
        {layout === "expanded" && (
          <div
            style={{
              marginTop: spacing[8],
              padding: `${spacing[4]} ${spacing[6]}`,
              backgroundColor: `${colors.accent[600]}10`,
              border: `1px solid ${colors.accent[600]}40`,
              borderRadius: borderRadius.lg,
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: typography.fontSize.sm,
                color: "rgba(255, 255, 255, 0.8)",
                lineHeight: typography.lineHeight.relaxed,
              }}
            >
              Sua segurança é nossa prioridade. Somos comprometidos com os mais altos
              padrões de proteção de dados, privacidade e conformidade regulatória.
              Conheça mais sobre nossa{" "}
              <a
                href="#security"
                style={{
                  color: colors.accent[600],
                  textDecoration: "underline",
                  fontWeight: typography.fontWeight.semibold,
                }}
              >
                política de segurança
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrustIndicators;
