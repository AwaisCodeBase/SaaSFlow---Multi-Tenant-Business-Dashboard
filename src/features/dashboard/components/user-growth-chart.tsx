"use client";

/**
 * UserGrowthChart — Grouped bar chart showing new vs. churned users per month.
 *
 * Uses Recharts v3 hooks API for the custom tooltip:
 * `useActiveTooltipDataPoints<UserGrowthPoint>()` returns the full data row
 * for the currently hovered X position so we can compute net growth inline.
 */

import { useTheme } from "next-themes";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  useIsTooltipActive,
  useActiveTooltipLabel,
  useActiveTooltipDataPoints,
} from "recharts";
import type { UserGrowthPoint } from "../data/mock";

function useChartColors() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return {
    primary: dark ? "#818cf8" : "#6366f1",
    danger: dark ? "#fb7185" : "#f43f5e",
    grid: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
    tick: dark ? "#6b7280" : "#9ca3af",
  };
}

function GrowthTooltip() {
  const isActive = useIsTooltipActive();
  const label = useActiveTooltipLabel();
  const dataPoints = useActiveTooltipDataPoints<UserGrowthPoint>();
  const colors = useChartColors();

  if (!isActive || !dataPoints?.length) return null;

  const point = dataPoints[0];
  if (!point) return null;

  const net = point.new - point.churned;

  return (
    <div className="rounded-lg border bg-popover px-3 py-2.5 shadow-lg">
      <p className="text-muted-foreground mb-1.5 text-xs font-medium">{label}</p>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: colors.primary }}
            aria-hidden="true"
          />
          <span className="text-muted-foreground">New:</span>
          <span className="font-semibold tabular-nums">{point.new}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: colors.danger }}
            aria-hidden="true"
          />
          <span className="text-muted-foreground">Churned:</span>
          <span className="font-semibold tabular-nums">{point.churned}</span>
        </div>
        <div className="border-t mt-1 pt-1 flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Net:</span>
          <span
            className={`font-semibold tabular-nums ${net >= 0 ? "text-green-500" : "text-red-500"}`}
          >
            {net >= 0 ? "+" : ""}
            {net}
          </span>
        </div>
      </div>
    </div>
  );
}

interface UserGrowthChartProps {
  data: UserGrowthPoint[];
}

export function UserGrowthChart({ data }: UserGrowthChartProps) {
  const colors = useChartColors();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
        barCategoryGap="30%"
        barGap={2}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={colors.grid}
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={{ fill: colors.tick, fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fill: colors.tick, fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <Tooltip content={<GrowthTooltip />} cursor={{ fill: colors.grid }} />
        <Legend
          iconSize={8}
          iconType="circle"
          wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
        />
        <Bar
          dataKey="new"
          name="New"
          fill={colors.primary}
          radius={[3, 3, 0, 0]}
        />
        <Bar
          dataKey="churned"
          name="Churned"
          fill={colors.danger}
          radius={[3, 3, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
