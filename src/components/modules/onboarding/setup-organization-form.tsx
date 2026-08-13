"use client";

import { useForm } from "@tanstack/react-form";
import { LoaderCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as z from "zod";
import { AuthErrorAlert } from "@/components/modules/auth/auth-error-alert";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";

/** better-auth rejects a duplicate slug with this code. */
const SLUG_TAKEN_CODE = "ORGANIZATION_ALREADY_EXISTS";

const setupOrganizationSchema = z.object({
  name: z.string().trim().min(1, "Give your organization a name"),
});

/** Turns a display name into a URL-safe slug, e.g. "Ada's Realty" -> "adas-realty". */
function toSlug(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "organization";
}

export function SetupOrganizationForm({
  defaultName,
}: {
  defaultName: string;
}) {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      name: defaultName,
    },
    validators: {
      onBlur: setupOrganizationSchema,
      onSubmit: setupOrganizationSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      const name = value.name.trim();
      const baseSlug = toSlug(name);

      // The slug is derived rather than asked for, so a collision is our
      // problem to solve, not something to hand back to the user.
      for (let attempt = 0; attempt < 5; attempt++) {
        const slug =
          attempt === 0
            ? baseSlug
            : `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

        const { error } = await authClient.organization.create({ name, slug });

        if (!error) {
          // Creating an organization also makes it the active one.
          router.push(AFTER_AUTH_REDIRECT);
          router.refresh();
          return;
        }

        if (error.code !== SLUG_TAKEN_CODE) {
          setAuthError(
            error.message ??
              "We could not create your organization. Try again.",
          );
          return;
        }
      }

      setAuthError("That name is already taken. Try a slightly different one.");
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
        <form.Field name="name">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && field.state.meta.errors.length > 0;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Organization name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="text"
                  autoComplete="organization"
                  aria-invalid={isInvalid}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                />
                {isInvalid ? (
                  <FieldError errors={field.state.meta.errors} />
                ) : (
                  <FieldDescription>
                    You can rename this later, and invite people once it exists.
                  </FieldDescription>
                )}
              </Field>
            );
          }}
        </form.Field>
      </FieldGroup>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
            {isSubmitting ? "Creating…" : "Create organization"}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}

