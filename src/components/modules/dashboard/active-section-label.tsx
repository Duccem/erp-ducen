"use client";

import { usePathname } from "next/navigation";
import { DASHBOARD_NAV_ITEMS, isNavItemActive } from "./config";

/**
 * Names the section you are in, next to the sidebar trigger. Renders nothing
 * on routes that live outside the main nav rather than guessing a label.
 */
export function ActiveSectionLabel() {
  const pathname = usePathname();
  const active = DASHBOARD_NAV_ITEMS.find((item) =>
    isNavItemActive(item.href, pathname),
  );

  if (!active) {
    return null;
  }

  return (
    <span className="text-sm font-semibold tracking-tight">{active.label}</span>
  );
}
