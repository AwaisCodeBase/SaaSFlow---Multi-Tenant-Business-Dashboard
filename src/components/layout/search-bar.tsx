"use client";

/**
 * SearchBar — Command palette trigger.
 *
 * In Phase 1 this renders as a styled input that shows the keyboard shortcut.
 * In a real production app, clicking it would open a full command palette
 * (cmdk library) with search across customers, invoices, settings, etc.
 *
 * The Cmd+K shortcut is registered globally for power users.
 */

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const [focused, setFocused] = useState(false);

  // Register Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        // TODO: open command palette
        const input = document.getElementById("global-search");
        input?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative hidden w-64 md:block">
      <Search
        className="text-muted-foreground absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
        aria-hidden="true"
      />
      <Input
        id="global-search"
        type="search"
        placeholder="Search…"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "h-8 rounded-md pl-8 pr-16 text-sm transition-all",
          focused ? "w-80" : "w-64",
        )}
        aria-label="Search"
      />
      {/* Keyboard shortcut hint */}
      <div
        className="text-muted-foreground/60 absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-0.5"
        aria-hidden="true"
      >
        <kbd className="border-border bg-muted rounded border px-1 py-0.5 font-mono text-[10px]">
          ⌘
        </kbd>
        <kbd className="border-border bg-muted rounded border px-1 py-0.5 font-mono text-[10px]">
          K
        </kbd>
      </div>
    </div>
  );
}
