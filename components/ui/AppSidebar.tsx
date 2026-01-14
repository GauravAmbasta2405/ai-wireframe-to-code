"use client";

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { CircleDollarSign, Home, Paintbrush } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const items = [
  { title: "Workspace", url: "/dashboard", icon: Home },
  { title: "Design", url: "/designs", icon: Paintbrush },
  { title: "Credits", url: "/credits", icon: CircleDollarSign },
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
        &lt;/&gt;
      </div>
      <div>
        <h2 className="font-bold text-lg">Wireframe to Code</h2>
        <p className="text-xs text-gray-400">Build Awesome</p>
      </div>
    </div>
  );
}

export function AppSidebar() {
  const path = usePathname();

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="mt-6 space-y-2">
              {items.map((item) => {
                const active = path === item.url;
                return (
                  <Link
                    href={item.url}
                    key={item.url}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition
                    ${
                      active
                        ? "bg-blue-100 text-blue-700"
                        : "hover:bg-gray-100 text-gray-600"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.title}
                  </Link>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 text-xs text-gray-400 text-center">
        © 2026 FrameCraft AI
      </SidebarFooter>
    </Sidebar>
  );
}
