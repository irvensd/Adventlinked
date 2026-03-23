"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/layout/AppShell";

const publicPaths = ["/sign-in", "/sign-up", "/onboarding"];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated && !publicPaths.some((p) => pathname.startsWith(p))) {
      router.replace("/sign-in");
    }
  }, [isAuthenticated, pathname, router]);

  const showRightSidebar =
    pathname === "/feed" || pathname.startsWith("/network");
  const showLeftSidebar = pathname === "/feed";

  if (!isAuthenticated) {
    return null;
  }

  return (
    <AppShell showRightSidebar={showRightSidebar} showLeftSidebar={showLeftSidebar}>
      {children}
    </AppShell>
  );
}
