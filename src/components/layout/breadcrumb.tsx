"use client";

/**
 * Breadcrumb — Auto-generated navigation trail from pathname.
 *
 * /customers/abc123 → Users / Customer Details
 *
 * The label lookup uses the NAV_ITEMS config first, then falls back to
 * a formatted version of the path segment. Dynamic segments ([id]) are
 * formatted from the URL (e.g. "abc123" → "abc123").
 *
 * In production you'd pass the actual record name (e.g. "Acme Corp")
 * via a `labels` prop from the Server Component that fetched the data.
 */

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/config/app";

// Map path segments to human-readable labels.
// NAV_ITEMS provides labels for known routes; others get formatted.
function getSegmentLabel(segment: string): string {
  // Check nav items for an exact href match (e.g. "customers" → "Users")
  const normalizedHref = `/${segment}`;
  const navItem = NAV_ITEMS.find((item) => item.href === normalizedHref);
  if (navItem) return navItem.label;

  // Format settings sub-pages
  const settingsMap: Record<string, string> = {
    profile: "Profile",
    organization: "Organization",
    team: "Team",
    subscriptions: "Subscriptions",
  };
  if (settingsMap[segment]) return settingsMap[segment];

  // Format the segment: "my-feature" → "My Feature"
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent: boolean;
}

export function AppBreadcrumb() {
  const pathname = usePathname();

  // Split pathname into segments, filter empty strings
  const segments = pathname.split("/").filter(Boolean);

  // Build breadcrumb items with cumulative hrefs
  const items: BreadcrumbItem[] = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    return {
      label: getSegmentLabel(segment),
      href,
      isCurrent: index === segments.length - 1,
    };
  });

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm">
        {/* Home link */}
        <li>
          <Link
            href="/dashboard"
            className={cn(
              "text-muted-foreground hover:text-foreground transition-colors",
              pathname === "/dashboard" && "text-foreground",
            )}
            aria-label="Dashboard home"
          >
            <Home className="size-3.5" aria-hidden="true" />
          </Link>
        </li>

        {/* Path segments */}
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1.5">
            <ChevronRight
              className="text-muted-foreground/50 size-3.5"
              aria-hidden="true"
            />
            {item.isCurrent ? (
              <span
                className="text-foreground font-medium"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
