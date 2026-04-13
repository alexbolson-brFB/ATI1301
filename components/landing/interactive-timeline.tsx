"use client";

import { useState } from "react";
import { ChevronDown, Check, Clock, Target } from "lucide-react";
import {
  colors,
  spacing,
  typography,
  transitions,
  borderRadius,
} from "@/lib/design-tokens";

export type TimelineStatus = "completed" | "in-progress" | "planned";

export interface TimelineItem {
  id: string;
  quarter: string;
  year: number;
  title: string;
  description: string;
  status: TimelineStatus;
  features?: string[];
  icon?: React.ReactNode;
}

interface InteractiveTimelineProps {
  items: TimelineItem[];
  title?: string;
  subtitle?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const StatusConfig: Record<TimelineStatus, { color: string; icon: React.ReactNode; label: string }> = {
  completed: {
    color: colors.semantic.success,
    icon: <Check className="w-5 h-5" />,
    label: "Concluído",
  },
  "in-progress": {
    color: colors.accent[600],
    icon: <Clock className="w-5 h-5" />,
    label: "Em Progresso",
  },
  planned: {
    color: "rgba(255, 255, 255, 0.4)",
    icon: <Target className="w-5 h-5" />,
    label: "Planejado",
  },
};

/**
 * InteractiveTimeline Component
 * Displays roadmap with expandable items and status indicators
 * Supports horizontal and vertical orientations
 */
export function InteractiveTimeline({
  items,
  title = "Roadmap",
  subtitle,
  orientation = "vertical",
  className = "",
}: InteractiveTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id || null);

  const toggleExpanded = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section style={{ padding: `${spacing[8]} 0` }} className={className}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: `0 ${spacing[4]}` }}>
        {/* Header */}
        <div style={{ marginBottom: spacing[8], textAlign: "center" }}>
          <h2
            style={{
              fontSize: typography.fontSize['3xl'],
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

        {/* Timeline */}
        {orientation === "vertical" ? (
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            {items.map((item, index) => {
              const isExpanded = expandedId === item.id;
              const statusConfig = StatusConfig[item.status];

              return (
                <div
                  key={item.id}
                  style={{
                    marginBottom: spacing[6],
                    position: "relative",
                  }}
                >
                  {/* Timeline Line */}
                  {index !== items.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "20px",
                        top: "64px",
                        width: "2px",
                        height: `calc(100% + ${spacing[6]})`,
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                      }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Main Card */}
                  <button
                    onClick={() => toggleExpanded(item.id)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: spacing[4],
                      padding: spacing[4],
                      backgroundColor: colors.primary[800],
                      border: `1px solid ${statusConfig.color}40`,
                      borderRadius: borderRadius.lg,
                      cursor: "pointer",
                      transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
                      transform: isExpanded ? "translateX(8px)" : "translateX(0)",
                      boxShadow: isExpanded
                        ? `0 8px 20px ${statusConfig.color}20`
                        : "0 2px 8px rgba(0, 0, 0, 0.2)",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => {
                      if (!isExpanded) {
                        (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[700];
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isExpanded) {
                        (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[800];
                      }
                    }}
                  >
                    {/* Status Indicator */}
                    <div
                      style={{
                        position: "relative",
                        zIndex: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "40px",
                        height: "40px",
                        borderRadius: borderRadius.full,
                        backgroundColor: statusConfig.color,
                        color: colors.primary[800],
                        flexShrink: 0,
                        transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
                        transform: isExpanded ? "scale(1.1)" : "scale(1)",
                      }}
                    >
                      {statusConfig.icon}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: spacing[2], marginBottom: spacing[1] }}>
                        <span
                          style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            color: statusConfig.color,
                            textTransform: "uppercase",
                            letterSpacing: typography.letterSpacing.wide,
                          }}
                        >
                          {item.quarter} {item.year}
                        </span>
                        <span
                          style={{
                            fontSize: typography.fontSize.xs,
                            color: "rgba(255, 255, 255, 0.5)",
                            backgroundColor: statusConfig.color,
                            color: colors.primary[800],
                            padding: `${spacing[1]} ${spacing[2]}`,
                            borderRadius: borderRadius.full,
                            fontWeight: typography.fontWeight.semibold,
                          }}
                        >
                          {statusConfig.label}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: typography.fontSize.xl,
                          fontWeight: typography.fontWeight.bold,
                          color: colors.neutral.white,
                          marginBottom: spacing[1],
                          display: "flex",
                          alignItems: "center",
                          gap: spacing[2],
                        }}
                      >
                        {item.icon && <span>{item.icon}</span>}
                        {item.title}
                      </h3>

                      <p
                        style={{
                          fontSize: typography.fontSize.sm,
                          color: "rgba(255, 255, 255, 0.7)",
                          lineHeight: typography.lineHeight.relaxed,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* Expand Button */}
                    <ChevronDown
                      className="w-5 h-5 flex-shrink-0"
                      style={{
                        color: "rgba(255, 255, 255, 0.5)",
                        transition: `transform ${transitions.durations.normal} ${transitions.timingFunctions.smooth}`,
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>

                  {/* Expanded Content */}
                  {isExpanded && item.features && item.features.length > 0 && (
                    <div
                      style={{
                        marginTop: spacing[3],
                        padding: spacing[4],
                        backgroundColor: `${colors.primary[700]}80`,
                        border: `1px solid ${statusConfig.color}20`,
                        borderRadius: borderRadius.lg,
                        animation: `slideDown 0.3s ${transitions.timingFunctions.springMedium}`,
                      }}
                    >
                      <h4
                        style={{
                          fontSize: typography.fontSize.sm,
                          fontWeight: typography.fontWeight.semibold,
                          color: colors.neutral.white,
                          marginBottom: spacing[3],
                          textTransform: "uppercase",
                          letterSpacing: typography.letterSpacing.wide,
                        }}
                      >
                        Recursos
                      </h4>

                      <ul
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr",
                          gap: spacing[2],
                        }}
                      >
                        {item.features.map((feature, i) => (
                          <li
                            key={i}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: spacing[2],
                              fontSize: typography.fontSize.sm,
                              color: "rgba(255, 255, 255, 0.8)",
                              animation: `slideInLeft 0.3s ${transitions.timingFunctions.springMedium}`,
                              animationDelay: `${i * 50}ms`,
                            }}
                          >
                            <span
                              style={{
                                width: "6px",
                                height: "6px",
                                borderRadius: borderRadius.full,
                                backgroundColor: statusConfig.color,
                                flexShrink: 0,
                              }}
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          // Horizontal Timeline
          <div
            style={{
              display: "flex",
              gap: spacing[4],
              overflowX: "auto",
              paddingBottom: spacing[4],
              margin: `0 -${spacing[4]}`,
              padding: `0 ${spacing[4]} ${spacing[4]} ${spacing[4]}`,
            }}
          >
            {items.map((item) => {
              const isExpanded = expandedId === item.id;
              const statusConfig = StatusConfig[item.status];

              return (
                <button
                  key={item.id}
                  onClick={() => toggleExpanded(item.id)}
                  style={{
                    minWidth: "280px",
                    display: "flex",
                    flexDirection: "column",
                    gap: spacing[3],
                    padding: spacing[4],
                    backgroundColor: colors.primary[800],
                    border: `1px solid ${statusConfig.color}40`,
                    borderRadius: borderRadius.lg,
                    cursor: "pointer",
                    transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
                    transform: isExpanded ? "translateY(-8px)" : "translateY(0)",
                    boxShadow: isExpanded
                      ? `0 12px 24px ${statusConfig.color}20`
                      : "0 2px 8px rgba(0, 0, 0, 0.2)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isExpanded) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[700];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isExpanded) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[800];
                    }
                  }}
                >
                  {/* Status Indicator */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: spacing[2],
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "32px",
                        height: "32px",
                        borderRadius: borderRadius.full,
                        backgroundColor: statusConfig.color,
                        color: colors.primary[800],
                      }}
                    >
                      {statusConfig.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: typography.fontSize.xs, color: statusConfig.color, fontWeight: typography.fontWeight.semibold }}>
                        {item.quarter} {item.year}
                      </div>
                      <div style={{ fontSize: typography.fontSize.xs, color: "rgba(255, 255, 255, 0.5)" }}>
                        {statusConfig.label}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ textAlign: "left" }}>
                    <h3
                      style={{
                        fontSize: typography.fontSize.lg,
                        fontWeight: typography.fontWeight.bold,
                        color: colors.neutral.white,
                        marginBottom: spacing[1],
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: typography.fontSize.sm,
                        color: "rgba(255, 255, 255, 0.6)",
                        lineHeight: typography.lineHeight.snug,
                        display: "-webkit-box",
                        WebkitLineClamp: isExpanded ? 4 : 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Status Legend */}
        <div
          style={{
            display: "flex",
            gap: spacing[6],
            justifyContent: "center",
            marginTop: spacing[8],
            padding: spacing[4],
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            borderRadius: borderRadius.lg,
            flexWrap: "wrap",
          }}
        >
          {(Object.entries(StatusConfig) as Array<[TimelineStatus, typeof StatusConfig.completed]>).map(
            ([status, config]) => (
              <div
                key={status}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: spacing[2],
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "24px",
                    height: "24px",
                    borderRadius: borderRadius.full,
                    backgroundColor: config.color,
                    color: colors.primary[800],
                  }}
                >
                  {config.icon}
                </div>
                <span
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: "rgba(255, 255, 255, 0.7)",
                  }}
                >
                  {config.label}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default InteractiveTimeline;
