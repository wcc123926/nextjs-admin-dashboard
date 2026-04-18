"use client";

import { SidebarProvider } from "@/components/Layouts/sidebar/sidebar-context";
import { NotificationProvider } from "@/contexts/notification-context";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="light" attribute="class">
      <NotificationProvider>
        <SidebarProvider>{children}</SidebarProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
