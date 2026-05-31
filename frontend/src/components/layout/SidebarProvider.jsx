"use client";

import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarProvider({ children }) {
  return <SidebarProvider>{children}</SidebarProvider>;
}