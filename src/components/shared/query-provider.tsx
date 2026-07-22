"use client";

/**
 * TanStack Query (React Query) provider.
 *
 * This must be a Client Component because it initializes client-side
 * state for caching, synchronization, and background refetching.
 *
 * In production you'd also configure:
 * - staleTime: how long cached data is considered fresh (prevents refetching)
 * - gcTime: how long unused data stays in the cache
 * - retry: how many times to retry failed requests
 */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  // Create QueryClient inside useState to ensure each session gets its own
  // instance and the config is not shared between server renders
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // 60 seconds before data is considered stale
            staleTime: 60 * 1000,
            // 5 minutes before unused cached data is garbage collected
            gcTime: 5 * 60 * 1000,
            // Retry failed requests up to 2 times
            retry: 2,
            // Don't refetch on window focus in development — less noise
            refetchOnWindowFocus: process.env.NODE_ENV === "production",
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* DevTools panel only appears in development */}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
