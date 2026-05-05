"use client";

import { useState, useMemo } from "react";
import { Search, Filter, X } from "lucide-react";
import {
  Resource,
  ResourceType,
  ResourceCategory,
  filterResources,
  getAllTypes,
  getAllCategories,
} from "@/lib/resource-registry";
import { ResourceCard } from "./resource-card";
import {
  colors,
  spacing,
  typography,
  transitions,
  borderRadius,
} from "@/lib/design-tokens";

interface ResourceGridProps {
  resources?: Resource[];
  title?: string;
  subtitle?: string;
  showFilters?: boolean;
  showSearch?: boolean;
  maxColumns?: number;
  itemsPerPage?: number;
  className?: string;
}

/**
 * ResourceGrid Component
 * Dynamic grid with filtering, searching, and pagination
 * Bento-style layout with responsive columns
 */
export function ResourceGrid({
  resources = [],
  title = "Recursos",
  subtitle,
  showFilters = true,
  showSearch = true,
  maxColumns = 3,
  itemsPerPage = 12,
  className = "",
}: ResourceGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<
    ResourceCategory[]
  >([]);
  const [selectedTypes, setSelectedTypes] = useState<ResourceType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Get available options
  const availableCategories = useMemo(
    () => Array.from(new Set(resources.map((r) => r.category))),
    [resources]
  );
  const availableTypes = useMemo(
    () => Array.from(new Set(resources.map((r) => r.type))),
    [resources]
  );

  // Filter resources
  const filteredResources = useMemo(() => {
    return filterResources({
      types: selectedTypes.length > 0 ? selectedTypes : undefined,
      categories: selectedCategories.length > 0 ? selectedCategories : undefined,
      query: searchQuery,
    }).filter((r) => resources.some((resource) => resource.id === r.id));
  }, [resources, searchQuery, selectedCategories, selectedTypes]);

  // Paginate
  const paginatedResources = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredResources.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredResources, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredResources.length / itemsPerPage);

  // Toggle filters
  const toggleCategory = (category: ResourceCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1); // Reset to first page
  };

  const toggleType = (type: ResourceType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedTypes([]);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery || selectedCategories.length > 0 || selectedTypes.length > 0;

  return (
    <section style={{ padding: `${spacing[8]} 0` }} className={className}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: `0 ${spacing[4]}` }}>
        {/* Header */}
        <div style={{ marginBottom: spacing[8] }}>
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
                maxWidth: "600px",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Search & Filters */}
        {(showSearch || showFilters) && (
          <div style={{ marginBottom: spacing[8] }}>
            {/* Search Bar */}
            {showSearch && (
              <div
                style={{
                  position: "relative",
                  marginBottom: spacing[6],
                }}
              >
                <Search
                  className="w-5 h-5"
                  style={{
                    position: "absolute",
                    left: spacing[4],
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "rgba(255, 255, 255, 0.5)",
                  }}
                />
                <input
                  type="text"
                  placeholder="Buscar recursos..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  style={{
                    width: "100%",
                    padding: `${spacing[3]} ${spacing[4]} ${spacing[3]} ${spacing[10]}`,
                    backgroundColor: colors.primary[800],
                    border: `1px solid rgba(255, 255, 255, 0.1)`,
                    borderRadius: borderRadius.lg,
                    color: colors.neutral.white,
                    fontSize: typography.fontSize.sm,
                    transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = colors.accent[600];
                    (e.target as HTMLInputElement).style.backgroundColor = colors.primary[700];
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = "rgba(255, 255, 255, 0.1)";
                    (e.target as HTMLInputElement).style.backgroundColor = colors.primary[800];
                  }}
                />
              </div>
            )}

            {/* Filters */}
            {showFilters && (
              <div>
                {/* Category Filters */}
                <div style={{ marginBottom: spacing[4] }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: spacing[2],
                      marginBottom: spacing[3],
                    }}
                  >
                    <Filter className="w-4 h-4" style={{ color: colors.accent[600] }} />
                    <label
                      style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: colors.neutral.white,
                      }}
                    >
                      Categoria
                    </label>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: spacing[2],
                      flexWrap: "wrap",
                    }}
                  >
                    {availableCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => toggleCategory(category)}
                        style={{
                          padding: `${spacing[2]} ${spacing[3]}`,
                          backgroundColor: selectedCategories.includes(category)
                            ? colors.accent[600]
                            : "rgba(255, 255, 255, 0.05)",
                          color: selectedCategories.includes(category)
                            ? colors.primary[800]
                            : "rgba(255, 255, 255, 0.7)",
                          border: `1px solid ${
                            selectedCategories.includes(category)
                              ? colors.accent[600]
                              : "rgba(255, 255, 255, 0.1)"
                          }`,
                          borderRadius: borderRadius.full,
                          fontSize: typography.fontSize.xs,
                          fontWeight: typography.fontWeight.medium,
                          cursor: "pointer",
                          transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                        }}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type Filters */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: spacing[2],
                      marginBottom: spacing[3],
                    }}
                  >
                    <label
                      style={{
                        fontSize: typography.fontSize.sm,
                        fontWeight: typography.fontWeight.semibold,
                        color: colors.neutral.white,
                      }}
                    >
                      Tipo de Recurso
                    </label>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: spacing[2],
                      flexWrap: "wrap",
                    }}
                  >
                    {availableTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => toggleType(type)}
                        style={{
                          padding: `${spacing[2]} ${spacing[3]}`,
                          backgroundColor: selectedTypes.includes(type)
                            ? colors.accent[600]
                            : "rgba(255, 255, 255, 0.05)",
                          color: selectedTypes.includes(type)
                            ? colors.primary[800]
                            : "rgba(255, 255, 255, 0.7)",
                          border: `1px solid ${
                            selectedTypes.includes(type)
                              ? colors.accent[600]
                              : "rgba(255, 255, 255, 0.1)"
                          }`,
                          borderRadius: borderRadius.full,
                          fontSize: typography.fontSize.xs,
                          fontWeight: typography.fontWeight.medium,
                          cursor: "pointer",
                          transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                        }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <div style={{ marginTop: spacing[4] }}>
                    <button
                      onClick={clearFilters}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: spacing[2],
                        padding: `${spacing[2]} ${spacing[3]}`,
                        backgroundColor: "transparent",
                        color: colors.accent[600],
                        border: "none",
                        fontSize: typography.fontSize.xs,
                        fontWeight: typography.fontWeight.medium,
                        cursor: "pointer",
                        transition: `color ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = colors.accent[700];
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = colors.accent[600];
                      }}
                    >
                      <X className="w-3 h-3" />
                      Limpar Filtros
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Results Count */}
        <div
          style={{
            marginBottom: spacing[6],
            fontSize: typography.fontSize.sm,
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          {filteredResources.length === 0 ? (
            "Nenhum recurso encontrado"
          ) : (
            <>
              Mostrando {paginatedResources.length} de{" "}
              <strong>{filteredResources.length}</strong> recurso
              {filteredResources.length !== 1 ? "s" : ""}
            </>
          )}
        </div>

        {/* Grid */}
        {filteredResources.length > 0 ? (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(300px, 1fr))`,
                gap: spacing[6],
                marginBottom: spacing[8],
              }}
            >
              {paginatedResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacing[3],
                  marginTop: spacing[8],
                }}
              >
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  style={{
                    padding: `${spacing[2]} ${spacing[4]}`,
                    backgroundColor:
                      currentPage === 1
                        ? "rgba(255, 255, 255, 0.05)"
                        : colors.primary[700],
                    color:
                      currentPage === 1
                        ? "rgba(255, 255, 255, 0.3)"
                        : colors.neutral.white,
                    border: `1px solid rgba(255, 255, 255, 0.1)`,
                    borderRadius: borderRadius.md,
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.medium,
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                  }}
                >
                  Anterior
                </button>

                <div
                  style={{
                    display: "flex",
                    gap: spacing[1],
                    alignItems: "center",
                  }}
                >
                  {Array.from({ length: Math.min(totalPages, 5) }).map(
                    (_, i) => {
                      const pageNum = currentPage > 3 ? currentPage - 2 + i : i + 1;
                      if (pageNum > totalPages) return null;

                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          style={{
                            width: "32px",
                            height: "32px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor:
                              currentPage === pageNum
                                ? colors.accent[600]
                                : "rgba(255, 255, 255, 0.05)",
                            color:
                              currentPage === pageNum
                                ? colors.primary[800]
                                : colors.neutral.white,
                            border: `1px solid ${
                              currentPage === pageNum
                                ? colors.accent[600]
                                : "rgba(255, 255, 255, 0.1)"
                            }`,
                            borderRadius: borderRadius.md,
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.semibold,
                            cursor: "pointer",
                            transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                          }}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: `${spacing[2]} ${spacing[4]}`,
                    backgroundColor:
                      currentPage === totalPages
                        ? "rgba(255, 255, 255, 0.05)"
                        : colors.primary[700],
                    color:
                      currentPage === totalPages
                        ? "rgba(255, 255, 255, 0.3)"
                        : colors.neutral.white,
                    border: `1px solid rgba(255, 255, 255, 0.1)`,
                    borderRadius: borderRadius.md,
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.medium,
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    transition: `all ${transitions.durations.fast} ${transitions.timingFunctions.smooth}`,
                  }}
                >
                  Próxima
                </button>
              </div>
            )}
          </>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: spacing[8],
              color: "rgba(255, 255, 255, 0.5)",
            }}
          >
            <p style={{ fontSize: typography.fontSize.lg }}>
              Nenhum recurso encontrado. Tente ajustar seus filtros.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ResourceGrid;
