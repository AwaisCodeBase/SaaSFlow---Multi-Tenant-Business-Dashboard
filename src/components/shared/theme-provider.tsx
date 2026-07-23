"use client";

/**
 * ThemeProvider — Wraps next-themes for the entire application.
 *
 * Must be a Client Component: it reads localStorage and listens to
 * the OS `prefers-color-scheme` media query.
 *
 * Configuration:
 *   attribute="class"      → next-themes toggles a `dark` class on <html>
 *                            Tailwind's `@custom-variant dark` reads this class
 *   defaultTheme="system"  → first visit follows OS preference
 *   enableSystem           → OS preference changes update the theme live
 *   disableTransitionOnChange → prevents CSS transitions firing mid-theme-change
 *                              (prevents color animations looking weird)
 *
 * The THEME_STORAGE_KEY is exported so Jest tests can clear it between runs.
 */

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export const THEME_STORAGE_KEY = "saasflow-theme";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey={THEME_STORAGE_KEY}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
