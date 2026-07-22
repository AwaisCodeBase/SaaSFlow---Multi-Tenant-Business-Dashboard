/**
 * Centralized application configuration.
 * All magic strings, limits, and feature flags live here — never scattered inline.
 */

export const APP_CONFIG = {
  name: "SaaSFlow",
  description: "Multi-tenant business dashboard for modern SaaS companies",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supportEmail: "support@saasflow.io",
} as const;

export const AUTH_CONFIG = {
  sessionMaxAge: 30 * 24 * 60 * 60, // 30 days in seconds
  cookieName: "saasflow_session",
} as const;

export const PAGINATION_CONFIG = {
  defaultLimit: 20,
  maxLimit: 100,
} as const;

export const PLAN_CONFIG = {
  free: {
    label: "Free",
    maxMembers: 2,
    maxCustomers: 100,
  },
  starter: {
    label: "Starter",
    maxMembers: 5,
    maxCustomers: 1000,
  },
  pro: {
    label: "Pro",
    maxMembers: 20,
    maxCustomers: 10000,
  },
  enterprise: {
    label: "Enterprise",
    maxMembers: Infinity,
    maxCustomers: Infinity,
  },
} as const;

// Navigation items for the dashboard sidebar
export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: "BarChart3",
  },
  {
    label: "Customers",
    href: "/customers",
    icon: "Users",
  },
  {
    label: "Billing",
    href: "/billing",
    icon: "CreditCard",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "Settings",
  },
] as const;
