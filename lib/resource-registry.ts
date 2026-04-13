/**
 * Resource Registry - Centralized Resource Management
 * Type-safe, validated resources for whitepapers, blogs, videos, case studies
 * Supports i18n and dynamic link management via links-config.ts
 */

import { LINKS, type LinkKey } from './links-config';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type ResourceType = 'whitepaper' | 'blog' | 'video' | 'case-study' | 'documentation' | 'guide';

export type ResourceCategory = 
  | 'security' 
  | 'architecture' 
  | 'performance' 
  | 'tutorials' 
  | 'best-practices' 
  | 'integrations' 
  | 'compliance' 
  | 'infrastructure';

export interface Resource {
  id: string;
  type: ResourceType;
  category: ResourceCategory;
  title: string;
  description: string;
  summary?: string;
  linkKey?: LinkKey; // Reference to links-config
  fallbackUrl?: string; // Fallback if linkKey not found
  imageUrl?: string;
  tags?: string[];
  author?: string;
  publishedDate?: Date;
  readTime?: number; // minutes (for blogs/guides)
  featured?: boolean;
  icon?: React.ReactNode;
  metadata?: Record<string, string | number | boolean>;
}

export interface ResourceCollection {
  name: string;
  description?: string;
  resources: Resource[];
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Validate resource data
 */
export function validateResource(resource: Resource): boolean {
  if (!resource.id || !resource.type || !resource.category) {
    console.warn('[Resource Registry] Missing required fields:', resource);
    return false;
  }
  return true;
}

/**
 * Get URL for resource (from linkKey or fallback)
 */
export function getResourceUrl(resource: Resource): string | null {
  if (resource.linkKey) {
    const link = LINKS[resource.linkKey];
    if (link && link.href) return link.href;
  }
  return resource.fallbackUrl || null;
}

/**
 * Filter resources by type
 */
export function filterByType(
  resources: Resource[],
  type: ResourceType | ResourceType[]
): Resource[] {
  const types = Array.isArray(type) ? type : [type];
  return resources.filter((r) => types.includes(r.type));
}

/**
 * Filter resources by category
 */
export function filterByCategory(
  resources: Resource[],
  category: ResourceCategory | ResourceCategory[]
): Resource[] {
  const categories = Array.isArray(category) ? category : [category];
  return resources.filter((r) => categories.includes(r.category));
}

/**
 * Search resources by text
 */
export function searchResources(
  resources: Resource[],
  query: string
): Resource[] {
  const q = query.toLowerCase();
  return resources.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.tags?.some((tag) => tag.toLowerCase().includes(q))
  );
}

/**
 * Sort resources by date (newest first)
 */
export function sortByDate(resources: Resource[]): Resource[] {
  return [...resources].sort(
    (a, b) => (b.publishedDate?.getTime() || 0) - (a.publishedDate?.getTime() || 0)
  );
}

/**
 * Get featured resources
 */
export function getFeaturedResources(resources: Resource[]): Resource[] {
  return resources.filter((r) => r.featured);
}

// ============================================================================
// RESOURCE COLLECTIONS (Examples)
// ============================================================================

/**
 * Security & Compliance Resources
 */
export const securityResources: Resource[] = [
  {
    id: 'security-audit-whitepaper',
    type: 'whitepaper',
    category: 'security',
    title: 'Security Audit & Compliance Framework',
    description: 'Complete guide to security audits, compliance frameworks, and best practices for SaaS platforms.',
    summary: 'Comprehensive security audit methodology',
    linkKey: 'WHITEPAPER_TECHNICAL',
    imageUrl: '/images/resources/security-whitepaper.png',
    tags: ['security', 'compliance', 'audit'],
    author: 'FoundLab Security Team',
    publishedDate: new Date('2026-01-15'),
    featured: true,
    metadata: {
      pages: 32,
      downloadCount: 1250,
      rating: 4.8,
    },
  },
  {
    id: 'security-best-practices',
    type: 'guide',
    category: 'best-practices',
    title: 'Security Best Practices Guide',
    description: 'Step-by-step guide to implementing security best practices in your infrastructure.',
    linkKey: 'DOCUMENTATION',
    imageUrl: '/images/resources/security-guide.png',
    tags: ['security', 'infrastructure'],
    author: 'FoundLab Team',
    publishedDate: new Date('2026-02-01'),
    readTime: 15,
    featured: true,
  },
];

/**
 * Architecture & Infrastructure Resources
 */
export const architectureResources: Resource[] = [
  {
    id: 'scalable-arch-whitepaper',
    type: 'whitepaper',
    category: 'architecture',
    title: 'Building Scalable Cloud Architectures',
    description: 'Detailed technical whitepaper on designing and scaling cloud applications for millions of users.',
    linkKey: 'WHITEPAPER_TECHNICAL',
    imageUrl: '/images/resources/scalable-arch.png',
    tags: ['architecture', 'scalability', 'cloud'],
    author: 'Infrastructure Team',
    publishedDate: new Date('2025-12-10'),
    featured: true,
    metadata: {
      pages: 48,
      complexity: 'advanced',
    },
  },
  {
    id: 'infra-setup-guide',
    type: 'guide',
    category: 'infrastructure',
    title: 'Complete Infrastructure Setup Guide',
    description: 'Comprehensive guide for setting up production-ready infrastructure with FoundLab.',
    linkKey: 'DOCUMENTATION',
    imageUrl: '/images/resources/infra-setup.png',
    tags: ['infrastructure', 'devops'],
    publishedDate: new Date('2026-01-20'),
    readTime: 45,
    featured: false,
  },
];

/**
 * Performance Resources
 */
export const performanceResources: Resource[] = [
  {
    id: 'perf-optimization-blog',
    type: 'blog',
    category: 'performance',
    title: 'Performance Optimization Strategies',
    description: 'Real-world strategies for optimizing application performance and reducing latency.',
    linkKey: 'BLOG',
    imageUrl: '/images/resources/perf-optimization.png',
    tags: ['performance', 'optimization'],
    author: 'Performance Engineering',
    publishedDate: new Date('2026-02-05'),
    readTime: 12,
    featured: true,
  },
  {
    id: 'perf-benchmarks-guide',
    type: 'guide',
    category: 'performance',
    title: 'Performance Benchmarking Guide',
    description: 'How to benchmark and measure performance improvements effectively.',
    linkKey: 'DOCUMENTATION',
    publishedDate: new Date('2026-01-25'),
    readTime: 20,
  },
];

/**
 * Integration Resources
 */
export const integrationResources: Resource[] = [
  {
    id: 'integration-tutorial-1',
    type: 'video',
    category: 'integrations',
    title: 'Third-Party Integration Tutorial',
    description: 'Video walkthrough of integrating popular third-party services with FoundLab.',
    linkKey: 'YOUTUBE_CHANNEL',
    imageUrl: '/images/resources/integration-video.png',
    tags: ['integration', 'tutorial', 'video'],
    author: 'DevRel Team',
    publishedDate: new Date('2026-02-01'),
    featured: false,
  },
  {
    id: 'integration-documentation',
    type: 'documentation',
    category: 'integrations',
    title: 'Integration API Documentation',
    description: 'Complete API reference for third-party integrations.',
    linkKey: 'DOCUMENTATION',
    imageUrl: '/images/resources/api-docs.png',
    tags: ['api', 'integration', 'documentation'],
    featured: true,
  },
];

/**
 * Case Studies
 */
export const caseStudies: Resource[] = [
  {
    id: 'case-study-startup',
    type: 'case-study',
    category: 'best-practices',
    title: 'Startup Success Case Study',
    description: 'How a fast-growing startup improved security and performance with FoundLab.',
    linkKey: 'BLOG',
    imageUrl: '/images/resources/case-study-startup.png',
    tags: ['case-study', 'startup', 'success-story'],
    author: 'Sales Engineering',
    publishedDate: new Date('2026-01-30'),
    featured: true,
    metadata: {
      company: 'TechStartup Inc',
      industry: 'SaaS',
      resultImprovement: '40%',
    },
  },
  {
    id: 'case-study-enterprise',
    type: 'case-study',
    category: 'security',
    title: 'Enterprise Security Deployment',
    description: 'How a Fortune 500 company implemented FoundLab across their global infrastructure.',
    linkKey: 'BLOG',
    imageUrl: '/images/resources/case-study-enterprise.png',
    tags: ['case-study', 'enterprise', 'security'],
    publishedDate: new Date('2026-01-15'),
    featured: true,
    metadata: {
      company: 'Global Tech Corp',
      industry: 'Enterprise',
      usersProtected: '500K+',
    },
  },
];

// ============================================================================
// ALL RESOURCES COLLECTION
// ============================================================================

export const ALL_RESOURCES: Resource[] = [
  ...securityResources,
  ...architectureResources,
  ...performanceResources,
  ...integrationResources,
  ...caseStudies,
];

/**
 * Get all resources
 */
export function getAllResources(): Resource[] {
  return ALL_RESOURCES.filter(validateResource);
}

/**
 * Get resource by ID
 */
export function getResourceById(id: string): Resource | undefined {
  return ALL_RESOURCES.find((r) => r.id === id);
}

/**
 * Get all categories
 */
export function getAllCategories(): ResourceCategory[] {
  const categories = new Set<ResourceCategory>();
  ALL_RESOURCES.forEach((r) => categories.add(r.category));
  return Array.from(categories).sort();
}

/**
 * Get all types
 */
export function getAllTypes(): ResourceType[] {
  const types = new Set<ResourceType>();
  ALL_RESOURCES.forEach((r) => types.add(r.type));
  return Array.from(types).sort();
}

/**
 * Get resources by multiple filters
 */
export function filterResources(options: {
  types?: ResourceType[];
  categories?: ResourceCategory[];
  featured?: boolean;
  query?: string;
}): Resource[] {
  let results = ALL_RESOURCES;

  if (options.types?.length) {
    results = filterByType(results, options.types);
  }

  if (options.categories?.length) {
    results = filterByCategory(results, options.categories);
  }

  if (options.featured !== undefined) {
    results = results.filter((r) => r.featured === options.featured);
  }

  if (options.query) {
    results = searchResources(results, options.query);
  }

  return results.filter(validateResource);
}

// ============================================================================
// RESOURCE PRESETS
// ============================================================================

export const resourcePresets = {
  // Top featured resources
  topFeatured: () => sortByDate(getFeaturedResources(ALL_RESOURCES)).slice(0, 6),

  // Latest resources
  latest: () => sortByDate(ALL_RESOURCES).slice(0, 10),

  // Security focused
  securityFocused: () =>
    filterByCategory(ALL_RESOURCES, ['security', 'compliance']).slice(0, 8),

  // For developers
  forDevelopers: () =>
    filterResources({
      categories: ['architecture', 'integrations', 'tutorials'],
    }).slice(0, 12),

  // Quick start
  quickStart: () => filterByType(ALL_RESOURCES, ['guide', 'video']).slice(0, 5),

  // Documentation
  documentation: () =>
    filterByType(ALL_RESOURCES, ['documentation', 'guide']),
} as const;

/**
 * Get preset resources
 */
export function getPresetResources(
  preset: keyof typeof resourcePresets
): Resource[] {
  return resourcePresets[preset]();
}

// ============================================================================
// EXPORT
// ============================================================================

export default {
  getAllResources,
  getResourceById,
  getAllCategories,
  getAllTypes,
  filterResources,
  getPresetResources,
  getResourceUrl,
  filterByType,
  filterByCategory,
  searchResources,
  sortByDate,
  getFeaturedResources,
};
