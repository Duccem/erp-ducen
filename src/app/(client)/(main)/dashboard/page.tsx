import type { Metadata } from "next";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: "Dashboard · Real State",
  description: "Your Real State workspace.",
};

/**
 * Placeholder. It exists so the membership guard in the layout above has
 * something to guard — replace the body once the real dashboard lands.
 */
export default async function DashboardPage() {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  const organizations = await auth.api.listOrganizations({
    headers: requestHeaders,
  });

  const activeOrganization =
    organizations.find(
      (item) => item.id === session?.session.activeOrganizationId,
    ) ?? organizations[0];

  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        {activeOrganization?.name}
      </h1>
      <p className="text-sm text-muted-foreground">
        Your workspace is ready. Listings and teammates will show up here.
      </p>
    </div>
  );
}
