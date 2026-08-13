"use client";

import { BuildingIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AFTER_AUTH_REDIRECT } from "@/components/modules/auth/config";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { DASHBOARD_NAV_ITEMS, isNavItemActive } from "./config";

type AppSidebarProps = {
  organizationName: string;
  userEmail: string;
};

/**
 * The app shell navigation. It is a client component because the active item
 * comes from the current pathname; everything it renders is otherwise static.
 */
export function AppSidebar({ organizationName, userEmail }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={organizationName}
              render={<Link href={AFTER_AUTH_REDIRECT} />}
            >
              <span className="flex aspect-square size-8 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                <BuildingIcon className="size-4" />
              </span>
              <span className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold tracking-tight">
                  {organizationName}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  Ducen
                </span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {DASHBOARD_NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isNavItemActive(item.href, pathname)}
                    tooltip={item.label}
                    render={<Link href={item.href} />}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={userEmail} className="cursor-default">
              <span className="truncate text-muted-foreground">
                {userEmail}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

