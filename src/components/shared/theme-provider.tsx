"use client";

/**
 * ThemeProvider wraps next-themes for system/dark/light theme switching.
 * Must be a Client Component because it reads localStorage and listens
 * to the system prefers-color-scheme media query.
 */

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
