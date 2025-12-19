"use client";

import { CreditCard, Layers, Package } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { NavMain } from "~/components/layout/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";
import Logo from "~/public/logo.svg";

const data = {
  navMain: [
    {
      title: "Produk",
      url: "/dashboard",
      icon: Package,
    },
    {
      title: "Stok",
      url: "/dashboard/stocks",
      icon: Layers,
    },
    {
      title: "Transaksi",
      url: "/dashboard/transactions",
      icon: CreditCard,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground cursor-default hover:bg-transparent active:bg-transparent"
            >
              <div className="bg-accent text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <Image
                  src={Logo}
                  width={20}
                  height={20}
                  className="size-5!"
                  alt={"Logo"}
                />
              </div>
              <div className="grid flex-1 text-start text-sm leading-tight">
                <span className="truncate font-semibold">MycoDash</span>
                <span className="truncate text-xs">Manajemen Inventaris</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* Replace <TeamSwitch /> with the following <AppTitle />
         /* if you want to use the normal app title instead of TeamSwitch dropdown */}
        {/* <AppTitle /> */}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
    </Sidebar>
  );
}
