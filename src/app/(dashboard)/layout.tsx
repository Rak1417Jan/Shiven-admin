"use client";

import { useState } from "react";

import { AdminSidebar } from "@/components/shared/AdminSidebar";
import { AdminTopbar } from "@/components/shared/AdminTopbar";
import { AuthGuard } from "@/components/shared/AuthGuard";
import { HeaderCategories } from "@/components/shared/HeaderCategories";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AuthGuard>
      <div className="flex min-h-dvh">
        <AdminSidebar className="hidden md:block" collapsed={collapsed} />
        <div className="min-w-0 flex-1 flex flex-col">
          <AdminTopbar
            onToggleSidebar={() => setCollapsed((prev) => !prev)}
            sidebarCollapsed={collapsed}
          />
          <HeaderCategories />
          <main className="flex-1 overflow-auto bg-[#F2F4F8]">
            <div className="mx-auto w-full max-w-6xl px-4 py-6">
              <div className="rounded-lg bg-white p-4 shadow-sm">{children}</div>
              <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>© 2024 Platform Admin. All rights reserved.</span>
                <span className="hidden sm:inline">Version 2.5.0</span>
                <a
                  href="/contact-developer"
                  className="text-primary hover:underline"
                >
                  Contact Support
                </a>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
