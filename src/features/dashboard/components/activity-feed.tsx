/**
 * ActivityFeed — Recent event timeline.
 *
 * Server Component — receives data as a prop (no hooks, no browser APIs).
 * In production this component stays exactly the same; only the data source changes:
 *
 *   // Phase 6 — real data:
 *   const activity = await getRecentActivity(orgId, { limit: 6 });
 *   <ActivityFeed items={activity} />
 */

import { formatCurrency } from "@/lib/utils";
import type { ActivityItem, ActivityType } from "../data/mock";

// ─── Activity type metadata ───────────────────────────────────────────────────

const TYPE_META: Record<
  ActivityType,
  { dotColor: string; label: string }
> = {
  payment_received: { dotColor: "bg-green-500", label: "Payment" },
  user_signup: { dotColor: "bg-blue-500", label: "Sign Up" },
  subscription_upgraded: { dotColor: "bg-violet-500", label: "Upgrade" },
  invoice_created: { dotColor: "bg-amber-500", label: "Invoice" },
  user_churned: { dotColor: "bg-red-500", label: "Churn" },
  export_completed: { dotColor: "bg-slate-400", label: "Export" },
};

// ─── Individual activity item ─────────────────────────────────────────────────

function ActivityRow({ item }: { item: ActivityItem }) {
  const meta = TYPE_META[item.type];

  return (
    <div className="flex items-start gap-3">
      {/* Avatar circle */}
      <div className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
        {item.avatarFallback}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block size-1.5 rounded-full ${meta.dotColor}`}
            aria-hidden="true"
          />
          <span className="text-sm font-medium leading-none">{item.title}</span>
          {item.amount !== undefined && (
            <span className="text-muted-foreground ml-auto shrink-0 text-xs tabular-nums">
              {formatCurrency(item.amount)}
            </span>
          )}
        </div>
        <p className="text-muted-foreground text-xs leading-relaxed">
          <span className="font-medium">{item.actor}</span> — {item.description}
        </p>
      </div>

      {/* Timestamp */}
      <time
        className="text-muted-foreground shrink-0 text-xs"
        dateTime={item.timestamp}
      >
        {item.timestamp}
      </time>
    </div>
  );
}

// ─── Feed ─────────────────────────────────────────────────────────────────────

interface ActivityFeedProps {
  items: ActivityItem[];
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div className="bg-card text-card-foreground flex flex-col gap-5 rounded-xl border p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold leading-none">Recent Activity</h3>
          <p className="text-muted-foreground mt-1 text-xs">
            Latest events across your organization
          </p>
        </div>
        <button className="text-primary text-xs font-medium hover:underline">
          View all
        </button>
      </div>

      {/* Timeline */}
      <div
        className="flex flex-col gap-4"
        role="feed"
        aria-label="Recent activity feed"
      >
        {items.map((item, i) => (
          <div key={item.id}>
            <article aria-label={item.title}>
              <ActivityRow item={item} />
            </article>
            {/* Divider */}
            {i < items.length - 1 && (
              <div className="border-border mt-4 border-t" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
