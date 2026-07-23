"use client";

/**
 * UserMenu — Profile dropdown with avatar, user info, and nav links.
 *
 * Shows: user avatar (image or initials fallback), name, email in header.
 * Actions: Profile, Settings, Support, keyboard shortcut hints, Logout.
 *
 * Logout calls the Server Action directly — no fetch() needed.
 * The Server Action handles cookie clearing and the redirect to /login.
 */

import { useTransition } from "react";
import Link from "next/link";
import { User, Settings, HelpCircle, LogOut, Loader2, ChevronsUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { signOutAction } from "@/features/auth/actions/auth.actions";
import { getInitials } from "@/lib/utils";

interface UserMenuProps {
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
}

export function UserMenu({ user }: UserMenuProps) {
  const [isPending, startTransition] = useTransition();
  const initials = getInitials(user.name);

  function handleSignOut() {
    startTransition(async () => {
      await signOutAction();
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            className="ring-offset-background hover:bg-muted flex items-center gap-2 rounded-md px-1.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2"
            aria-label="Open user menu"
          />
        }
      >
        <Avatar size="sm">
          {user.image ? (
            <AvatarImage src={user.image} alt={user.name} />
          ) : null}
          <AvatarFallback className="text-xs font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <span className="hidden text-sm font-medium md:block">
          {user.name.split(" ")[0]}
        </span>
        <ChevronsUpDown
          className="text-muted-foreground hidden size-3.5 md:block"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="end" className="w-56">
        {/* User info header */}
        <div className="flex items-center gap-2.5 px-1.5 py-2">
          <Avatar size="default">
            {user.image ? (
              <AvatarImage src={user.image} alt={user.name} />
            ) : null}
            <AvatarFallback className="text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="text-foreground truncate text-sm font-semibold">
              {user.name}
            </span>
            <span className="text-muted-foreground truncate text-xs">
              {user.email}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Navigation links */}
        <DropdownMenuItem>
          <User className="size-4" aria-hidden="true" />
          <Link href="/settings/profile" className="flex w-full items-center gap-1.5">
            Profile
          </Link>
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuItem>
          <Settings className="size-4" aria-hidden="true" />
          <Link href="/settings" className="flex w-full items-center gap-1.5">
            Settings
          </Link>
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuItem>
          <HelpCircle className="size-4" aria-hidden="true" />
          <span>Support</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Sign out */}
        <DropdownMenuItem
          variant="destructive"
          onSelect={handleSignOut}
          disabled={isPending}
          className="cursor-pointer"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut className="size-4" aria-hidden="true" />
          )}
          {isPending ? "Signing out…" : "Sign out"}
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
