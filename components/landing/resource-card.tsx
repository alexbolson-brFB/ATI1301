"use client";

import { useState } from "react";
import { ArrowRight, Bookmark, Share2 } from "lucide-react";
import { Resource, getResourceUrl } from "@/lib/resource-registry";
import { SafeLinkButton } from "@/components/safe-link";
import { colors, spacing, typography, transitions, borderRadius, shadows } from "@/lib/design-tokens";

interface ResourceCardProps {
  resource: Resource;
  onClick?: (resource: Resource) => void;
  showPreview?: boolean;
  className?: string;
}

const ResourceTypeIcons: Record<string, string> = {
  whitepaper: "📄",
  blog: "✍️",
  video: "🎥",
  "case-study": "📊",
  documentation: "📚",
  guide: "📖",
};

const CategoryColors: Record<string, { bg: string; text: string }> = {
  security: { bg: "rgba(239, 68, 68, 0.1)", text: colors.semantic.error },
  architecture: { bg: "rgba(79, 70, 229, 0.1)", text: colors.tech[500] },
  performance: { bg: "rgba(59, 130, 246, 0.1)", text: colors.semantic.info },
  tutorials: { bg: "rgba(16, 185, 129, 0.1)", text: colors.semantic.success },
  "best-practices": { bg: "rgba(236, 168, 214, 0.1)", text: colors.accent[600] },
  integrations: { bg: "rgba(0, 217, 255, 0.1)", text: colors.cyan[600] },
  compliance: { bg: "rgba(245, 158, 11, 0.1)", text: colors.semantic.warning },
  infrastructure: { bg: "rgba(79, 70, 229, 0.1)", text: colors.tech[500] },
};

/**
 * ResourceCard Component
 * Displays a single resource (whitepaper, blog, video, case study)
 * with preview, metadata, and interactive features
 */
export function ResourceCard({
  resource,
  onClick,
  showPreview = true,
  className = "",
}: ResourceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const categoryColor = CategoryColors[resource.category] || {
    bg: "rgba(255, 255, 255, 0.05)",
    text: "rgba(255, 255, 255, 0.7)",
  };

  const resourceUrl = getResourceUrl(resource);

  return (
    <div
      className="group cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(resource)}
      style={{
        backgroundColor: colors.primary[800],
        borderRadius: borderRadius.xl,
        border: `1px solid rgba(255, 255, 255, 0.1)`,
        overflow: "hidden",
        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered
          ? `0 20px 40px rgba(236, 168, 214, 0.2)`
          : shadows.md,
      }}
    >
      {/* Image Container */}
      {resource.imageUrl && (
        <div
          style={{
            height: "200px",
            overflow: "hidden",
            backgroundColor: categoryColor.bg,
            position: "relative",
          }}
        >
          <img
            src={resource.imageUrl}
            alt={resource.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: `transform ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
              transform: isHovered ? "scale(1.05)" : "scale(1)",
            }}
          />

          {/* Overlay Badge */}
          <div
            style={{
              position: "absolute",
              top: spacing[3],
              right: spacing[3],
              display: "flex",
              alignItems: "center",
              gap: spacing[1],
              padding: `${spacing[1]} ${spacing[3]}`,
              backgroundColor: `${colors.primary[800]}e6`,
              borderRadius: borderRadius.full,
              fontSize: typography.fontSize.lg,
              backdropFilter: "blur(8px)",
              border: `1px solid rgba(255, 255, 255, 0.1)`,
            }}
          >
            {ResourceTypeIcons[resource.type] || "📌"}
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ padding: spacing[6] }}>
        {/* Category Badge */}
        <div
          style={{
            display: "inline-block",
            padding: `${spacing[1]} ${spacing[3]}`,
            backgroundColor: categoryColor.bg,
            color: categoryColor.text,
            borderRadius: borderRadius.full,
            fontSize: typography.fontSize.xs,
            fontWeight: typography.fontWeight.semibold,
            marginBottom: spacing[3],
            textTransform: "uppercase",
            letterSpacing: typography.letterSpacing.wide,
          }}
        >
          {resource.category}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            lineHeight: typography.lineHeight.snug,
            color: colors.neutral.white,
            marginBottom: spacing[2],
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {resource.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: typography.fontSize.sm,
            lineHeight: typography.lineHeight.relaxed,
            color: "rgba(255, 255, 255, 0.7)",
            marginBottom: spacing[4],
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {resource.description}
        </p>

        {/* Metadata */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: spacing[4],
            fontSize: typography.fontSize.xs,
            color: "rgba(255, 255, 255, 0.5)",
            marginBottom: spacing[4],
            paddingBottom: spacing[4],
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {resource.author && (
            <span>
              By <strong>{resource.author}</strong>
            </span>
          )}
          {resource.readTime && (
            <span>
              {resource.readTime} min read
            </span>
          )}
          {resource.publishedDate && (
            <span>
              {new Date(resource.publishedDate).toLocaleDateString("pt-BR")}
            </span>
          )}
        </div>

        {/* Tags */}
        {resource.tags && resource.tags.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: spacing[2],
              flexWrap: "wrap",
              marginBottom: spacing[4],
            }}
          >
            {resource.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  display: "inline-block",
                  padding: `${spacing[1]} ${spacing[2]}`,
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: borderRadius.md,
                  fontSize: typography.fontSize.xs,
                  color: colors.cyan[600],
                  border: `1px solid ${colors.cyan[600]}20`,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA & Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: spacing[3],
          }}
        >
          {resourceUrl ? (
            <a
              href={resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1,
                padding: `${spacing[3]} ${spacing[4]}`,
                backgroundColor: colors.accent[600],
                color: colors.primary[800],
                borderRadius: borderRadius.lg,
                fontWeight: typography.fontWeight.semibold,
                fontSize: typography.fontSize.sm,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: spacing[2],
                transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
                transform: isHovered ? "translateX(4px)" : "translateX(0)",
                cursor: "pointer",
                border: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = colors.accent[700];
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = colors.accent[600];
              }}
            >
              Acessar
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <button
              disabled
              style={{
                flex: 1,
                padding: `${spacing[3]} ${spacing[4]}`,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                color: "rgba(255, 255, 255, 0.5)",
                borderRadius: borderRadius.lg,
                fontWeight: typography.fontWeight.semibold,
                fontSize: typography.fontSize.sm,
                border: "none",
                cursor: "not-allowed",
              }}
            >
              Em Breve
            </button>
          )}

          {/* Action Icons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsSaved(!isSaved);
            }}
            style={{
              padding: spacing[2],
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: borderRadius.md,
              cursor: "pointer",
              color: isSaved ? colors.accent[600] : "rgba(255, 255, 255, 0.5)",
              transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="Salvar recurso"
          >
            <Bookmark
              className="w-4 h-4"
              fill={isSaved ? "currentColor" : "none"}
            />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              // Share functionality
            }}
            style={{
              padding: spacing[2],
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: borderRadius.md,
              cursor: "pointer",
              color: "rgba(255, 255, 255, 0.5)",
              transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.springMedium}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="Compartilhar recurso"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResourceCard;
