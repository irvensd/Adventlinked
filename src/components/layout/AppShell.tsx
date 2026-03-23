"use client";

import { DemoModeBanner } from "./DemoModeBanner";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { RightSidebar } from "./RightSidebar";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  showRightSidebar?: boolean;
  showLeftSidebar?: boolean;
}

export function AppShell({
  children,
  showRightSidebar = true,
  showLeftSidebar = true,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Solid surface so main content never shows through while scrolling */}
      <div className="sticky top-0 z-50 bg-[var(--surface)] [box-shadow:var(--shadow-sm)]">
        <DemoModeBanner />
        <Navbar />
      </div>
      <main
        className={cn(
          "flex-1 w-full max-w-7xl mx-auto px-5 py-12 pb-28 md:pb-12",
          "grid grid-cols-1 gap-8 lg:gap-10 xl:gap-12",
          showLeftSidebar &&
            showRightSidebar &&
            "lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_300px]",
          showLeftSidebar &&
            !showRightSidebar &&
            "lg:grid-cols-[260px_minmax(0,1fr)]",
          !showLeftSidebar && showRightSidebar && "xl:grid-cols-[minmax(0,1fr)_300px]"
        )}
      >
        {showLeftSidebar && <Sidebar />}
        <div className="min-w-0 min-h-0 w-full">{children}</div>
        {showRightSidebar && <RightSidebar />}
      </main>
      <MobileNav />
    </div>
  );
}
