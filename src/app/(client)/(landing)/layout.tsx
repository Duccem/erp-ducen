import { LandingFooter } from "@/components/modules/landing/landing-footer";
import { LandingHeader } from "@/components/modules/landing/landing-header";
import { getCurrentSession } from "@/lib/auth/server";

/**
 * The public marketing shell. It reads the session so the header can offer the
 * dashboard instead of the sign-in pair, which makes the route dynamic — the
 * alternative is a signed-in visitor watching the buttons swap after hydration.
 */
export default async function LandingLayout({ children }: LayoutProps<"/">) {
  const session = await getCurrentSession();

  return (
    <div className="flex min-h-svh flex-1 flex-col">
      <LandingHeader isAuthenticated={session !== null} />
      <main className="flex flex-1 flex-col">{children}</main>
      <LandingFooter />
    </div>
  );
}
