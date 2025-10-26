"use client";

import { History, LayoutDashboard, Settings, Users, Gift } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
// import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";

export interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function AdminSidebar({ activeTab, setActiveTab }: AdminSidebarProps) {
  const menuItems = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      id: "overview",
      href: "/dashboard",
      // onClick: () => setActiveTab("overview"),
    },
    {
      title: "Customers Management",
      icon: Users,
      id: "customers",
      href: "/customers",
    },
    {
      title: "Transactions",
      icon: History,
      id: "transactions",
      href: "/transactions",
    },
    {
      title: "Settings",
      icon: Settings,
      id: "settings",
      href: "/settings",
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <Gift className="h-8 w-8 text-primary" />
          <div>
            <h2 className="text-lg font-semibold">Loyalty Admin</h2>
            <p className="text-sm text-muted-foreground">Points Management</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Navigation</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => {
                      // Navigate to the href if provided
                      if (item.href) {
                        window.location.href = item.href;
                      }
                      setActiveTab(item.id);
                      console.log(`Active tab set to: ${item.id}`);
                    }}
                    isActive={activeTab === item.id}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
