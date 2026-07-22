/**
 * Global TypeScript types shared across the entire application.
 * Feature-specific types live in their respective feature/types/ folders.
 */

// Generic API response wrapper used by all server actions
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

// Pagination params passed to server actions and API routes
export type PaginationParams = {
  page: number;
  limit: number;
};

// Generic paginated response
export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// User roles within an organization
export type UserRole = "owner" | "admin" | "member" | "viewer";

// Subscription plan tiers
export type PlanTier = "free" | "starter" | "pro" | "enterprise";

// Generic sort direction
export type SortDirection = "asc" | "desc";

// Commonly reused date range filter
export type DateRange = {
  from: Date;
  to: Date;
};
