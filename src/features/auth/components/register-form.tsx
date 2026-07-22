"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { OAuthButtons } from "./oauth-buttons";
import { signUpAction } from "../actions/auth.actions";
import { registerSchema, type RegisterFormValues } from "../schemas/auth.schema";

// Password strength indicator
const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "Contains a number", test: (p: string) => /\d/.test(p) },
  { label: "Contains a letter", test: (p: string) => /[a-zA-Z]/.test(p) },
];

export function RegisterForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    },
  });

  const password = watch("password") ?? "";
  const acceptTerms = watch("acceptTerms");

  function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    startTransition(async () => {
      const result = await signUpAction(values);

      if (!result.success) {
        setServerError(result.error);
        return;
      }

      setRegisteredEmail(values.email);

      if (result.data.requiresVerification) {
        // Show verification required state
        setRegistrationComplete(true);
      } else {
        // Development: no email verification, go straight to dashboard
        toast.success("Account created! Welcome to SaaSFlow.");
        router.push("/dashboard");
        router.refresh();
      }
    });
  }

  // ── Email verification prompt ─────────────────────────────────────────────
  if (registrationComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 py-4 text-center"
      >
        <div className="bg-primary/10 flex size-14 items-center justify-center rounded-full">
          <CheckCircle2 className="text-primary size-7" />
        </div>
        <div>
          <p className="text-foreground font-semibold">Check your email</p>
          <p className="text-muted-foreground mt-1 text-sm">
            We sent a verification link to{" "}
            <span className="text-foreground font-medium">{registeredEmail}</span>
          </p>
        </div>
        <p className="text-muted-foreground text-xs">
          Click the link in the email to activate your account. Check your spam
          folder if you don&apos;t see it.
        </p>
        <Link
          href="/login"
          className="text-primary hover:text-primary/80 mt-2 text-sm font-medium transition-colors"
        >
          Back to sign in
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <OAuthButtons callbackUrl="/dashboard" label="Sign up with" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {serverError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-destructive/10 border-destructive/20 text-destructive flex items-center gap-2 rounded-md border px-3 py-2.5 text-sm"
              role="alert"
            >
              <AlertCircle className="size-4 shrink-0" />
              {serverError}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            autoFocus
            placeholder="Jane Smith"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name && (
            <p className="text-destructive text-xs" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-destructive text-xs" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              aria-invalid={Boolean(errors.password)}
              className="pr-10"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {/* Password strength checklist */}
          {password.length > 0 && (
            <ul className="mt-1 flex flex-col gap-1">
              {PASSWORD_RULES.map((rule) => {
                const passes = rule.test(password);
                return (
                  <li
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-xs transition-colors ${
                      passes ? "text-green-600 dark:text-green-400" : "text-muted-foreground"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${passes ? "bg-green-500" : "bg-muted-foreground/40"}`}
                    />
                    {rule.label}
                  </li>
                );
              })}
            </ul>
          )}
          {errors.password && (
            <p className="text-destructive text-xs" role="alert">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Repeat your password"
              aria-invalid={Boolean(errors.confirmPassword)}
              className="pr-10"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((p) => !p)}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-destructive text-xs" role="alert">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Terms */}
        <div className="flex flex-col gap-1">
          <div className="flex items-start gap-2">
            <Checkbox
              id="acceptTerms"
              checked={Boolean(acceptTerms)}
              onCheckedChange={(checked) =>
                setValue("acceptTerms", Boolean(checked))
              }
              className="mt-0.5"
            />
            <Label
              htmlFor="acceptTerms"
              className="cursor-pointer text-sm font-normal leading-snug"
            >
              I agree to the{" "}
              <Link href="/terms" className="text-primary hover:text-primary/80 underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-primary hover:text-primary/80 underline">
                Privacy Policy
              </Link>
            </Label>
          </div>
          {errors.acceptTerms && (
            <p className="text-destructive text-xs" role="alert">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        <Button type="submit" className="mt-2 w-full" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Creating account…
            </>
          ) : (
            "Create free account"
          )}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary hover:text-primary/80 font-medium transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
