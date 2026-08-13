"use client";

import type { AnyFieldApi } from "@tanstack/react-form";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function PasswordField({
  field,
  label,
  autoComplete,
  description,
  action,
}: {
  field: AnyFieldApi;
  label: string;
  autoComplete: "current-password" | "new-password";
  /** Hint shown while the field has no error to report. */
  description?: string;
  /** Rendered opposite the label, e.g. a "Forgot password?" link. */
  action?: React.ReactNode;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const isInvalid =
    field.state.meta.isTouched && field.state.meta.errors.length > 0;

  return (
    <Field data-invalid={isInvalid}>
      {action ? (
        <div className="flex items-center justify-between gap-4">
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          {action}
        </div>
      ) : (
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      )}

      <div className="relative">
        <Input
          id={field.name}
          name={field.name}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder="••••••••"
          aria-invalid={isInvalid}
          className="pr-10"
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(event) => field.handleChange(event.target.value)}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute inset-y-0 right-0.5 my-auto text-muted-foreground hover:bg-transparent hover:text-foreground"
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          {isVisible ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>

      {isInvalid ? (
        <FieldError errors={field.state.meta.errors} />
      ) : (
        description && <FieldDescription>{description}</FieldDescription>
      )}
    </Field>
  );
}
