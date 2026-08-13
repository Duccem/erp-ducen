import { isAPIError } from "better-auth/api";
import { MailXIcon, UserRoundXIcon } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { withRedirect } from "@/components/modules/auth/config";
import { AcceptInvitationActions } from "@/components/modules/onboarding/accept-invitation-actions";
import { SwitchAccountButton } from "@/components/modules/onboarding/switch-account-button";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: "Accept invitation · ERP Ducen",
  description: "Join an organization you have been invited to.",
};

type InvitationDetails = Awaited<ReturnType<typeof auth.api.getInvitation>>;

/**
 * The invitation id doubles as the token: better-auth only hands out its
 * details to a signed-in session whose email matches the invited address, so
 * knowing the id alone grants nothing.
 */
export default async function AcceptInvitationPage({
  params,
}: PageProps<"/accept-invitation/[invitationId]">) {
  const { invitationId } = await params;
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  const loginHref = withRedirect(
    "/login",
    `/accept-invitation/${invitationId}`,
  );

  // Bounce anonymous visitors through auth and back to this exact page.
  if (!session) {
    redirect(loginHref);
  }

  let invitation: InvitationDetails | null = null;
  let isWrongAccount = false;
  let failureMessage: string | null = null;

  try {
    invitation = await auth.api.getInvitation({
      query: { id: invitationId },
      headers: requestHeaders,
    });
  } catch (error) {
    if (isAPIError(error)) {
      isWrongAccount = error.status === "FORBIDDEN";
      failureMessage = error.body?.message ?? error.message;
    } else {
      throw error;
    }
  }

  if (isWrongAccount) {
    return (
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            This invitation is not for this account
          </h1>
          <p className="text-sm text-muted-foreground">
            {failureMessage} You are signed in as{" "}
            <span className="text-foreground">{session.user.email}</span>.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-2.5 border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            <UserRoundXIcon className="mt-0.5 size-4 shrink-0" />
            <span>
              Sign in with the address the invitation was sent to and you will
              land back on this invitation.
            </span>
          </div>

          <SwitchAccountButton redirectTo={loginHref} />

          <Button
            variant="ghost"
            size="lg"
            render={<Link href="/" />}
            nativeButton={false}
          >
            Back to home
          </Button>
        </div>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            This invitation is no longer valid
          </h1>
          <p className="text-sm text-muted-foreground">
            Invitations expire, and each one can only be used once. Ask for a
            fresh invitation to join.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-2.5 border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            <MailXIcon className="mt-0.5 size-4 shrink-0" />
            <span>
              If you received more than one email, only the newest link works.
            </span>
          </div>

          <Button size="lg" render={<Link href="/" />} nativeButton={false}>
            Back to home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Join {invitation.organizationName}
        </h1>
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground">{invitation.inviterEmail}</span>{" "}
          invited you to collaborate on Real State.
        </p>
      </header>

      <dl className="flex flex-col divide-y divide-border border border-border">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-sm text-muted-foreground">Organization</dt>
          <dd className="text-sm font-medium">{invitation.organizationName}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-sm text-muted-foreground">Your role</dt>
          <dd className="text-sm font-medium capitalize">{invitation.role}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-sm text-muted-foreground">Invited address</dt>
          <dd className="text-sm font-medium">{invitation.email}</dd>
        </div>
      </dl>

      <AcceptInvitationActions invitationId={invitation.id} />
    </div>
  );
}

