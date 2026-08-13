"use client";

import { useForm } from "@tanstack/react-form";
import { LoaderCircleIcon, MailCheckIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { AuthErrorAlert } from "./auth-error-alert";
import { PASSWORD_RESET_EXPIRY_MINUTES, RESET_PASSWORD_PATH } from "./config";

const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address"),
});

export function ForgotPasswordForm() {
  const [authError, setAuthError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onBlur: forgotPasswordSchema,
      onSubmit: forgotPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      const { error } = await authClient.requestPasswordReset({
        email: value.email,
        redirectTo: RESET_PASSWORD_PATH,
      });

      if (error) {
        setAuthError(
          error.message ?? "We could not send the reset link. Try again.",
        );
        return;
      }

      // better-auth answers identically whether or not the account exists, so
      // the confirmation below must stay deliberately vague.
      setSentTo(value.email);
    },
  });

  if (sentTo) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 border border-border bg-muted/40 px-4 py-4">
          <MailCheckIcon className="size-5 text-primary" />
          <p className="text-sm font-medium">Check your inbox</p>
          <p className="text-sm text-muted-foreground">
            If an account exists for{" "}
            <span className="text-foreground">{sentTo}</span>, we sent a link to
            reset your password. It expires in {PASSWORD_RESET_EXPIRY_MINUTES}{" "}
            minutes.
          </p>
        </div>

        <Button variant="outline" size="lg" onClick={() => setSentTo(null)}>
          Use a different email
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to log in
          </Link>
        </p>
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
        <form.Field name="email">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && field.state.meta.errors.length > 0;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={isInvalid}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
      </FieldGroup>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
            {isSubmitting ? "Sending link…" : "Send reset link"}
          </Button>
        )}
      </form.Subscribe>

      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link
          href="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Back to log in
        </Link>
      </p>
    </form>
  );
}

