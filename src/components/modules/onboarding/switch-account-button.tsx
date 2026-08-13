"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";

/** Signs the current user out, then sends them to `redirectTo` to sign back in. */
export function SwitchAccountButton({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleClick() {
    setIsPending(true);
    await authClient.signOut();
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <Button size="lg" disabled={isPending} onClick={handleClick}>
      {isPending && <LoaderCircleIcon className="animate-spin" />}
      {isPending ? "Signing out…" : "Sign in with a different account"}
    </Button>
  );
}

