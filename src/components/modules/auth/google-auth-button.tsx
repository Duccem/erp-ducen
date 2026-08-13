"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";
import { AFTER_AUTH_REDIRECT } from "./config";
import { GoogleIcon } from "./google-icon";

export function GoogleAuthButton({
  label,
  disabled,
  redirectTo = AFTER_AUTH_REDIRECT,
  onError,
}: {
  label: string;
  disabled?: boolean;
  redirectTo?: string;
  onError: (message: string | null) => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleClick() {
    onError(null);
    setIsSubmitting(true);

    // On success the browser is handed off to Google, so there is nothing to
    // do here — only the failure path returns control to us.
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: redirectTo,
    });

    if (error) {
      onError(error.message ?? "We could not reach Google. Try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      disabled={disabled || isSubmitting}
      onClick={handleClick}
    >
      {isSubmitting ? (
        <LoaderCircleIcon className="animate-spin" />
      ) : (
        <GoogleIcon />
      )}
      {label}
    </Button>
  );
}

