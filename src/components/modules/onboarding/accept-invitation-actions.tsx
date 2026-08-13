"use client";

import { CheckCircle2Icon, LoaderCircleIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthErrorAlert } from "@/components/modules/auth/auth-error-alert";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";

export function AcceptInvitationActions({
  invitationId,
}: {
  invitationId: string;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<"accept" | "decline" | null>(null);
  const [isDeclined, setIsDeclined] = useState(false);

  async function handleAccept() {
    setError(null);
    setPending("accept");

    const { error: acceptError } =
      await authClient.organization.acceptInvitation({
        invitationId,
      });

    if (acceptError) {
      setError(
        acceptError.message ??
          "We could not accept this invitation. Try again.",
      );
      setPending(null);
      return;
    }

    // Accepting also makes this the active organization for the session, so a
    // refresh is needed for server components to see the new membership.
    router.push(AFTER_AUTH_REDIRECT);
    router.refresh();
  }

  async function handleDecline() {
    setError(null);
    setPending("decline");

    const { error: rejectError } =
      await authClient.organization.rejectInvitation({
        invitationId,
      });

    if (rejectError) {
      setError(
        rejectError.message ??
          "We could not decline this invitation. Try again.",
      );
      setPending(null);
      return;
    }

    setIsDeclined(true);
  }

  if (isDeclined) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 border border-border bg-muted/40 px-4 py-4">
          <CheckCircle2Icon className="size-5 text-primary" />
          <p className="text-sm font-medium">Invitation declined</p>
          <p className="text-sm text-muted-foreground">
            Nothing was shared with you. Whoever invited you can send a new
            invitation if this was a mistake.
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Back to home
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <AuthErrorAlert message={error} />

      <Button size="lg" disabled={pending !== null} onClick={handleAccept}>
        {pending === "accept" && <LoaderCircleIcon className="animate-spin" />}
        {pending === "accept" ? "Joining…" : "Accept invitation"}
      </Button>

      <Button
        variant="ghost"
        size="lg"
        disabled={pending !== null}
        onClick={handleDecline}
      >
        {pending === "decline" && <LoaderCircleIcon className="animate-spin" />}
        {pending === "decline" ? "Declining…" : "Decline"}
      </Button>
    </div>
  );
}

