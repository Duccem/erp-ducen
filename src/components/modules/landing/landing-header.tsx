import Link from "next/link";
import { LANDING_NAV_ITEMS } from "./config";
import { LandingAuthActions } from "./landing-auth-actions";
import { LandingLogo } from "./landing-logo";
import { LandingMobileNav } from "./landing-mobile-nav";

/**
 * Sticky marketing header. The session is resolved by the landing layout and
 * passed down, so this stays a plain server component.
 */
export function LandingHeader({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/85 backdrop-blur-sm supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <LandingLogo />

        <nav className="hidden items-center gap-8 md:flex">
          {LANDING_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/60 transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LandingAuthActions
            isAuthenticated={isAuthenticated}
            className="hidden md:flex"
          />
          <LandingMobileNav isAuthenticated={isAuthenticated} />
        </div>
      </div>
    </header>
  );
}
