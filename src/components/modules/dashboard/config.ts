import {
  HandshakeIcon,
  HomeIcon,
  type LucideIcon,
  SquareStack,
  Users,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

/** The top level destinations of the app shell, in sidebar order. */
export const DASHBOARD_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/dashboard", icon: HomeIcon },
  { label: "Inventory", href: "/inventory", icon: SquareStack },
  { label: "Sales", href: "/sales", icon: HandshakeIcon },
  { label: "Customers", href: "/customers", icon: Users },
];

/**
 * A section stays highlighted while you are anywhere inside it, so
 * `/properties/abc` keeps "Properties" lit. Matching on the segment boundary
 * rather than a bare prefix keeps a future `/properties-archive` from
 * highlighting `/properties` too.
 */
export function isNavItemActive(href: string, pathname: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Cookie written by `SidebarProvider`; read on the server to avoid a flash. */
export const SIDEBAR_COOKIE_NAME = "sidebar_state";

