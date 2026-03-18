"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LogOut, Search, Menu, PlusCircle, ChevronDown } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminSidebar } from "./AdminSidebar";
import { getPageTitleFromRegistry } from "@/config/navigation";
import { useAuthStore } from "@/store/auth";

export function AdminTopbar({
  onToggleSidebar,
  sidebarCollapsed,
}: {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}) {
  const pathname = usePathname();
  const title = getPageTitleFromRegistry(pathname);
  const [platform, setPlatform] = useState<string>("All Platforms");
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-30 shrink-0 border-b bg-white">
      <div className="flex h-14 w-full items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hidden rounded-md border border-[#C8D0DC] bg-[#F2F4F8] p-1 text-[#2E5FA3] hover:bg-[#e1e4ec] lg:inline-flex"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs p-0">
              <AdminSidebar />
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {user?.firstName?.[0]?.toUpperCase() ?? "A"}
            </div>
            <div className="hidden flex-col text-xs sm:flex">
              <span className="font-semibold text-[#2E5FA3]">
                {user?.displayName || user?.email || "Admin Console"}
              </span>
              <span className="text-[10px] text-muted-foreground">
                Multi-Platform Control Center
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 text-xs"
              >
                <span>{platform}</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center">
              <DropdownMenuLabel>Select Platform View</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["All Platforms", "Astrology", "Vastu", "Poojari", "Handyman"].map(
                (name) => (
                  <DropdownMenuItem
                    key={name}
                    onSelect={() => setPlatform(name)}
                  >
                    {name}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <h1 className="hidden flex-1 text-center font-heading text-sm font-semibold text-foreground md:block">
            {title}
          </h1>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="relative hidden md:block">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search…"
              className="w-[220px] pl-7 pr-2 text-xs"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Quick Actions">
                <PlusCircle className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/bookings">New Booking</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/staff-tasks/staff-management">Add Staff</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/events">Create Event</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            aria-label="Notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent bg-transparent text-[#2E5FA3] hover:bg-[#F2F4F8]"
          >
            <Bell className="h-4 w-4" />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-xs font-medium"
              >
                <span className="hidden sm:inline">
                  {user?.displayName || user?.email || "Admin User"}
                </span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile-settings">Profile Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/change-password">Change Password</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/activity-log">Activity Log</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
