import { LinkIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/modules/auth/reset-password-form";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Reset password · ERP Ducen",
  description: "Choose a new password for your ERP Ducen account.",
};

/**
 * better-auth validates the emailed token first, then redirects here with
 * either `?token=` (good) or `?error=INVALID_TOKEN` (expired or already used).
 */
export default async function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  const { token } = await searchParams;
  const resetToken = typeof token === "string" ? token : undefined;

  if (!resetToken) {
    return (
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            This link is no longer valid
          </h1>
          <p className="text-sm text-muted-foreground">
            Password reset links expire quickly and can only be used once.
            Request a fresh one to continue.
          </p>
        </header>

        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-2.5 border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            <LinkIcon className="mt-0.5 size-4 shrink-0" />
            <span>
              If you opened this page from an old email, the newest email is the
              only one that works.
            </span>
          </div>

          <Button
            size="lg"
            render={<Link href="/forgot-password" />}
            nativeButton={false}
          >
            Request a new link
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
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Set a new password
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a password you have not used on this account before.
        </p>
      </header>

      <ResetPasswordForm token={resetToken} />
    </div>
  );
}

