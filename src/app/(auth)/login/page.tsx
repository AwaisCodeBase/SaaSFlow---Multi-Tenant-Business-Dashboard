import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your SaaSFlow account",
};

/**
 * Login page — Server Component.
 *
 * LoginForm is wrapped in <Suspense> because it calls useSearchParams()
 * to read the callbackUrl query param. Next.js requires any Client Component
 * that reads search params to be wrapped in a Suspense boundary — otherwise
 * the entire page would be forced into client-side rendering.
 *
 * The skeleton fallback matches the approximate form height so there's
 * no layout shift during the loading state.
 */
export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground text-sm">
          Sign in to your account to continue
        </p>
      </div>
      <Suspense fallback={<LoginFormSkeleton />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}

function LoginFormSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-8 w-full rounded-lg" />
    </div>
  );
}
