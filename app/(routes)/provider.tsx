"use client";
import React, { useEffect } from "react";
import { useAuthContext } from "../provider";
import { useRouter } from "next/navigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import axios from "axios";
import AppHeader from "@/components/ui/AppHeader";
import { AppSidebar } from "@/components/ui/AppSidebar";

function DashboardProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  // WAIT until auth finishes
  useEffect(() => {
    if (loading) return; // 👈 IMPORTANT
    if (!user) router.replace("/");
  }, [user, loading]);

  // call API only when ready
  useEffect(() => {
    if (!user?.email) return;

    axios.post("/api/user", {
      userName: user.user_metadata?.full_name || "Anonymous",
      userEmail: user.email,
    });
  }, [user]);

  if (loading) return null; // avoid flicker

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <AppHeader />
        <div className="p-10">{children}</div>
      </main>
    </SidebarProvider>
  );
}

export default DashboardProvider;
