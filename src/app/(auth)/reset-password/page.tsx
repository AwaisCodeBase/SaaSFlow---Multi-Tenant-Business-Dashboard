import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Set a new password for your account",
};

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

/**
 * Reset Password page — Server Component.
 *
 * The reset token is passed as a URL query param from the email link:
 * /reset-password?token=abc123
 *
 * We validate the token existence here on the server. If missing,
 * we immediately redirect to forgot-password to prevent a broken form state.
 * The actual token validity is checked server-side in the Server Action.
 */
export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;

  // No token in URL → redirect to forgot password
  if (!token) {
    redirect("/forgot-password");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold tracking-tight">Set new password</h1>
        <p className="text-muted-foreground text-sm">
          Choose a strong password for your account.
        </p>
      </div>
      {/* Token is passed as a prop — the form keeps it in a hidden field */}
      <ResetPasswordForm token={token} />
    </div>
  );
}
