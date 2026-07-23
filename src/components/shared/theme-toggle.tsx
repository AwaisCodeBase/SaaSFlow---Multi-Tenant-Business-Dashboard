"use client";

/**
 * ThemeToggle — Reusable theme-switching components.
 *
 * Exports two variants:
 *
 *   ThemeToggle         – compact icon-button dropdown for topbar / tight spaces
 *   ThemeToggleGroup    – segmented button group for settings pages / onboarding
 *
 * ### Hydration Safety
 * `useTheme()` returns `undefined` on the server and on the first client render
 * (before localStorage is read). Rendering a theme-dependent icon during SSR
 * would cause a React hydration mismatch warning.
 *
 * Fix: `mounted` guard. We render an invisible placeholder with the same
 * dimensions until the component is mounted, then swap in the real UI.
 * This preserves layout stability and silences the hydration warning.
 *
 * ### Why not use `resolvedTheme` for the icon?
 * `resolvedTheme` resolves "system" to either "light" or "dark" based on the
 * OS preference, which is perfect for knowing which icon to show currently.
 * We keep `theme` separate to track the *user's explicit choice* (including
 * "system") for highlighting the active option in the dropdown/group.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// ─── Shared config ────────────────────────────────────────────────────────────

type ThemeValue = "light" | "dark" | "system";

const THEMES: { value: ThemeValue; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

// ─── ThemeToggle (dropdown variant) ──────────────────────────────────────────

interface ThemeToggleProps {
  /** Extra classes for the trigger button */
  className?: string;
  /** Show a text label next to the icon */
  showLabel?: boolean;
}

/**
 * Compact dropdown version — ideal for topbars and tight spaces.
 * Shows the current resolved theme icon (Sun/Moon) and lets the user
 * pick Light, Dark, or System from a menu.
 */
export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Wait for client hydration before rendering theme-dependent UI
  useEffect(() => setMounted(true), []);

  // Placeholder with the same dimensions to prevent layout shift during hydration
  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size={showLabel ? "default" : "icon"}
        className={cn("pointer-events-none", className)}
        aria-hidden="true"
        tabIndex={-1}
      >
        <span className="size-4" />
      </Button>
    );
  }

  // Icon reflects the *resolved* theme (system resolves to light or dark)
  const CurrentIcon = resolvedTheme === "dark" ? Moon : Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size={showLabel ? "default" : "icon"}
            className={className}
          />
        }
        aria-label={`Theme: ${theme ?? "system"}. Click to change.`}
      >
        {/* Animated icon transition when the resolved theme changes */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={resolvedTheme}
            initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18, ease: "easeInOut" }}
            className="inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <CurrentIcon className="size-4" />
          </motion.span>
        </AnimatePresence>
        {showLabel && (
          <span className="ml-2 capitalize">{resolvedTheme ?? "Theme"}</span>
        )}
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="end" className="w-36">
        {THEMES.map(({ value, label, Icon }) => {
          const isActive = theme === value;
          return (
            <DropdownMenuItem
              key={value}
              onSelect={() => setTheme(value)}
              aria-current={isActive ? "true" : undefined}
              className={cn(isActive && "bg-accent font-medium")}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
              {isActive && (
                <Check
                  className="text-primary ml-auto size-3.5"
                  aria-hidden="true"
                />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ─── ThemeToggleGroup (segmented variant) ────────────────────────────────────

interface ThemeToggleGroupProps {
  /** Extra classes for the group container */
  className?: string;
}

/**
 * Segmented button group variant — ideal for settings pages.
 * All three options are always visible. Active option has a filled background.
 * Animated with a Framer Motion layout transition so the highlight slides
 * smoothly between buttons.
 */
export function ThemeToggleGroup({ className }: ThemeToggleGroupProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Render a skeleton group with the same size to prevent layout shift
  if (!mounted) {
    return (
      <div
        className={cn(
          "bg-muted flex h-9 items-center gap-0.5 rounded-lg p-1",
          className,
        )}
        aria-hidden="true"
      >
        {THEMES.map(({ value }) => (
          <span
            key={value}
            className="h-7 flex-1 rounded-md"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn(
        "bg-muted relative flex h-9 items-center gap-0.5 rounded-lg p-1",
        className,
      )}
    >
      {THEMES.map(({ value, label, Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(value)}
            className={cn(
              "relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {/* Animated sliding background */}
            {isActive && (
              <motion.span
                layoutId="theme-group-bg"
                className="bg-background absolute inset-0 rounded-md shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
                aria-hidden="true"
              />
            )}

            {/* Icon + label (above the animated bg via z-index) */}
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="size-3.5" aria-hidden="true" />
              <span>{label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
