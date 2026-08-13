"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LANDING_NAV_ITEMS } from "./config";
import { LandingAuthActions } from "./landing-auth-actions";

/**
 * The narrow-screen counterpart to the header nav. It owns its open state so
 * that tapping an anchor closes the drawer before the page scrolls.
 */
export function LandingMobileNav({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon-sm" className="md:hidden" />}
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>

      <SheetContent side="right" className="gap-0">
        <SheetHeader className="border-b border-foreground/10 px-6 py-5">
          <SheetTitle className="text-sm tracking-tight">Menu</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col px-6 py-2">
          {LANDING_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-foreground/10 py-4 text-sm font-medium text-foreground/70 transition-colors last:border-b-0 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SheetFooter className="px-6 pb-6">
          <LandingAuthActions
            isAuthenticated={isAuthenticated}
            block
            className="flex-col items-stretch gap-2"
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
