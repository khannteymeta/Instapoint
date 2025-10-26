"use client";

import * as React from "react";
import {
  IconCategory,
  IconCategoryFilled,
  IconChartBar,
  IconCube,
  IconDashboard,
  IconFileAi,
  IconFileDescription,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconSettings,
  IconUser,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Session } from "next-auth";
import Link from "next/link";
import { KeyIcon } from "lucide-react";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/portal/dashboard",
      icon: IconDashboard,
      tab: "dashboard",
      roles: ["superadmin", "admin"],
    },
    {
      title: "Merchants",
      url: "/portal/merchants",
      icon: IconListDetails,
      tab: "merchants",
      roles: ["superadmin"],
    },
    {
      title: "Users",
      url: "/portal/users",
      icon: IconFolder,
      tab: "users",
      roles: ["superadmin", "admin"],
    },
    {
      title: "Reports",
      url: "/portal/reports",
      icon: IconChartBar,
      tab: "reports",
      roles: ["admin", "superadmin"],
    },
    {
      title: "Tiers",
      url: "/portal/tiers",
      icon: IconInnerShadowTop,
      tab: "tiers",
      roles: ["admin"],
    },
    {
      title: "Rewards",
      url: "/portal/rewards",
      icon: IconFileDescription,
      tab: "rewards",
      roles: ["admin"],
    },
    {
      title: "Reward Categories",
      url: "/portal/reward-categories",
      icon: IconCategory,
      tab: "categories",
      roles: ["admin"],
    },
    {
      title: "Redemptions",
      url: "/portal/redemptions",
      icon: IconFileAi,
      tab: "redemptions",
      roles: ["admin"],
    },
    {
      title: "Customers",
      url: "/portal/customers",
      icon: IconUser,
      tab: "customers",
      roles: ["admin"],
    },
    {
      title: "Customer Groups",
      url: "/portal/customer-groups",
      icon: IconCategoryFilled,
      tab: "customer-groups",
      roles: ["admin"],
    },
    {
      title: "Transactions",
      url: "/portal/transactions",
      icon: IconListDetails,
      tab: "transactions",
      roles: ["admin"],
    },

    {
      title: "API Keys",
      url: "/portal/api-keys",
      icon: KeyIcon,
      tab: "api-keys",
      roles: ["superadmin", "admin"],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/portal/settings",
      icon: IconSettings,
      roles: ["superadmin", "admin"],
    },
    {
      title: "Get Help",
      url: "https://cubetiqs.com",
      icon: IconHelp,
      target: "_blank",
    },
  ],
};

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar> & { session: Session | null }) {
  const { session } = props;
  const role = session?.user?.role || "user";

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/portal/dashboard">
                <IconCube className="!size-5" />
                <span className="text-base font-semibold">{"Instapoint"}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain
          items={data.navMain.filter(
            (item) =>
              (item.roles?.length || 0) === 0 || item.roles.includes(role)
          )}
        />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={session?.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
