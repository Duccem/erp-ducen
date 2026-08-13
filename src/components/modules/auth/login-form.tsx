"use client";

import { useForm } from "@tanstack/react-form";
import { LoaderCircleIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { AuthErrorAlert } from "./auth-error-alert";
import { AFTER_AUTH_REDIRECT } from "./config";
import { GoogleAuthButton } from "./google-auth-button";
import { PasswordField } from "./password-field";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean(),
});

export function LoginForm({
  redirectTo = AFTER_AUTH_REDIRECT,
}: {
  redirectTo?: string;
}) {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    validators: {
      onBlur: loginSchema,
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      const { error } = await authClient.signIn.email({
        email: value.email,
        password: value.password,
        rememberMe: value.rememberMe,
      });

      if (error) {
        setAuthError(error.message ?? "We could not sign you in. Try again.");
        return;
      }

      router.push(redirectTo);
      router.refresh();
    },
  });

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

        <form.Field name="password">
          {(field) => (
            <PasswordField
              field={field}
              label="Password"
              autoComplete="current-password"
              action={
                <Link
                  href="/forgot-password"
                  className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              }
            />
          )}
        </form.Field>

        <form.Field name="rememberMe">
          {(field) => (
            <Field orientation="horizontal" className="gap-2.5">
              <Checkbox
                id={field.name}
                name={field.name}
                checked={field.state.value}
                onCheckedChange={(checked) => field.handleChange(checked)}
              />
              <FieldLabel
                htmlFor={field.name}
                className="font-normal text-muted-foreground"
              >
                Keep me signed in
              </FieldLabel>
            </Field>
          )}
        </form.Field>
      </FieldGroup>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <>
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
              {isSubmitting ? "Signing in…" : "Log in"}
            </Button>

            <FieldSeparator className="text-muted-foreground">
              or
            </FieldSeparator>

            <GoogleAuthButton
              label="Continue with Google"
              disabled={isSubmitting}
              redirectTo={redirectTo}
              onError={setAuthError}
            />
          </>
        )}
      </form.Subscribe>
    </form>
  );
}

