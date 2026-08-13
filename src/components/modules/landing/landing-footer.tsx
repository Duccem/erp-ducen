import Link from "next/link";
import { BRAND_NAME, LANDING_FOOTER_GROUPS } from "./config";
import { LandingLogo } from "./landing-logo";

export function LandingFooter() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div className="flex flex-col gap-4">
          <LandingLogo />
          <p className="max-w-xs text-sm leading-relaxed text-foreground/60">
            The all-in-one workspace for stock, sales and customers. Built for
            teams that would rather run the business than reconcile it.
          </p>
        </div>

        {LANDING_FOOTER_GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-foreground/50">
              {group.title}
            </h2>
            <ul className="flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-foreground/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-foreground/50 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <p>Made for businesses that outgrew the spreadsheet.</p>
        </div>
      </div>
    </footer>
  );
}
