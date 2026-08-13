import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  AFTER_AUTH_REDIRECT,
  SETUP_ORGANIZATION_PATH,
  withRedirect,
} from "@/components/modules/auth/config";
import { SetupOrganizationForm } from "@/components/modules/onboarding/setup-organization-form";
import { auth } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: "Set up your organization · ERP Ducen",
  description: "Name the organization you will work from.",
};

export default async function SetupOrganizationPage() {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (!session) {
    redirect(withRedirect("/login", SETUP_ORGANIZATION_PATH));
  }

  const organizations = await auth.api.listOrganizations({
    headers: requestHeaders,
  });

  // Already a member somewhere — whether they created one before or accepted
  // an invitation — so there is nothing to set up.
  if (organizations.length > 0) {
    redirect(AFTER_AUTH_REDIRECT);
  }

  const owner = session.user.name?.trim() || session.user.email.split("@")[0];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Set up your organization
        </h1>
        <p className="text-sm text-muted-foreground">
          This is the workspace your properties, documents and teammates live
          in. One is enough to get started.
        </p>
      </header>

      <SetupOrganizationForm defaultName={`${owner}'s organization`} />
    </div>
  );
}

