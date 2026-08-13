"use client";

import { useForm } from "@tanstack/react-form";
import { CheckCircle2Icon, LoaderCircleIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth/client";
import { AuthErrorAlert } from "./auth-error-alert";
import { MIN_PASSWORD_LENGTH } from "./config";
import { PasswordField } from "./password-field";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(
        MIN_PASSWORD_LENGTH,
        `Use at least ${MIN_PASSWORD_LENGTH} characters`,
      ),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export function ResetPasswordForm({ token }: { token: string }) {
  const [authError, setAuthError] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);

  const form = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onBlur: resetPasswordSchema,
      onSubmit: resetPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      const { error } = await authClient.resetPassword({
        newPassword: value.password,
        token,
      });

      if (error) {
        setAuthError(
          error.message ?? "We could not reset your password. Try again.",
        );
        return;
      }

      // `revokeSessionsOnPasswordReset` is on, so the user has to log in again
      // rather than being dropped straight into the app.
      setIsDone(true);
    },
  });

  if (isDone) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 border border-border bg-muted/40 px-4 py-4">
          <CheckCircle2Icon className="size-5 text-primary" />
          <p className="text-sm font-medium">Password updated</p>
          <p className="text-sm text-muted-foreground">
            You have been signed out everywhere. Log in with your new password
            to continue.
          </p>
        </div>

        <Button size="lg" render={<Link href="/login" />} nativeButton={false}>
          Continue to log in
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <AuthErrorAlert message={authError} />

      <FieldGroup className="gap-5">
        <form.Field name="password">
          {(field) => (
            <PasswordField
              field={field}
              label="New password"
              autoComplete="new-password"
              description={`At least ${MIN_PASSWORD_LENGTH} characters.`}
            />
          )}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => (
            <PasswordField
              field={field}
              label="Confirm new password"
              autoComplete="new-password"
            />
          )}
        </form.Field>
      </FieldGroup>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
            {isSubmitting ? "Updating password…" : "Update password"}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}

