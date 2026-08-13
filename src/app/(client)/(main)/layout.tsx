import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  AFTER_AUTH_REDIRECT,
  SETUP_ORGANIZATION_PATH,
  withRedirect,
} from "@/components/modules/auth/config";
import { ActiveSectionLabel } from "@/components/modules/dashboard/active-section-label";
import { AppSidebar } from "@/components/modules/dashboard/app-sidebar";
import { SIDEBAR_COOKIE_NAME } from "@/components/modules/dashboard/config";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/auth/server";

/**
 * Gate for everything behind the app shell: you need a session, and you need
 * to belong to an organization. A user who has neither created one nor
 * accepted an invitation is sent to set one up first.
 */
export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (!session) {
    redirect(withRedirect("/login", AFTER_AUTH_REDIRECT));
  }

  const organizations = await auth.api.listOrganizations({
    headers: requestHeaders,
  });

  if (organizations.length === 0) {
    redirect(SETUP_ORGANIZATION_PATH);
  }

  const activeOrganization =
    organizations.find(
      (item) => item.id === session.session.activeOrganizationId,
    ) ?? organizations[0];

  // Restore the collapsed/expanded choice on the server so the sidebar does
  // not flash open before the client picks the cookie up.
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== "false";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar
        organizationName={activeOrganization.name}
        userEmail={session.user.email}
      />

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4 md:px-6">
          <SidebarTrigger className="" />
          <ActiveSectionLabel />
        </header>

        <main className="flex flex-1 flex-col px-6 py-8 md:px-10">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

