import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2, XCircle, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Verify email",
};

interface VerifyEmailPageProps {
  searchParams: Promise<{ token?: string; error?: string }>;
}

/**
 * Email Verification page — Server Component.
 *
 * Better Auth redirects here after the user clicks the verification link.
 * The token is in the URL. We display success or error states.
 *
 * autoSignInAfterVerification is enabled in auth.ts, so a successful
 * verification creates a session and the user can immediately access
 * the dashboard.
 */
export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const { token, error } = await searchParams;

  // No token and no error → direct access, redirect away
  if (!token && !error) {
    redirect("/login" as string);
  }

  const isError = Boolean(error);
  const isExpired = error === "TOKEN_EXPIRED";

  return (
    <div className="flex flex-col items-center gap-6 py-4 text-center">
      {/* Icon */}
      <div
        className={`flex size-16 items-center justify-center rounded-full ${
          isError ? "bg-destructive/10" : "bg-primary/10"
        }`}
      >
        {isError ? (
          <XCircle className="text-destructive size-8" />
        ) : (
          <CheckCircle2 className="text-primary size-8" />
        )}
      </div>

      {/* Message */}
      {isError ? (
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold">
            {isExpired ? "Link expired" : "Verification failed"}
          </h1>
          <p className="text-muted-foreground text-sm">
            {isExpired
              ? "This verification link has expired. Request a new one below."
              : "This verification link is invalid. It may have already been used."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-bold">Email verified!</h1>
          <p className="text-muted-foreground text-sm">
            Your email address has been verified. You can now sign in to your
            account.
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex w-full flex-col gap-2">
        {isError ? (
          <Link
            href="/forgot-password"
            className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-all"
          >
            <Mail className="size-4" aria-hidden="true" />
            {isExpired ? "Request new link" : "Back to sign in"}
          </Link>
        ) : (
          <Link
            href="/dashboard"
            className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-8 w-full items-center justify-center rounded-lg px-2.5 text-sm font-medium transition-all"
          >
            Go to dashboard
          </Link>
        )}

        <Link
          href="/login"
          className="text-muted-foreground hover:text-foreground hover:bg-muted inline-flex h-8 w-full items-center justify-center rounded-lg px-2.5 text-sm font-medium transition-all"
        >
          Sign in instead
        </Link>
      </div>
    </div>
  );
}
