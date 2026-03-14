"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, Search, Menu, PlusCircle, ChevronDown } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminSidebar } from "./AdminSidebar";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/notifications": "Notifications",
  "/users/providers/astrologers": "Astrologers",
  "/users/providers/approvals": "Provider Approvals",
  "/users/customers": "Customers",
  "/services/categories": "Service Categories",
  "/services/listings": "Service Listings",
  "/services/pricing": "Pricing Rules",
  "/services/tags": "Tags & Labels",
  "/bookings": "Customer Availed Services",
  "/subscriptions/provider-plans": "Provider Plans",
  "/subscriptions/customer-premium-plans": "Customer Premium Plans",
  "/revenue-wallet/overview": "Revenue Overview",
  "/revenue-wallet/payouts": "Payouts",
  "/revenue-wallet/wallet": "Digital Wallet",
  "/content-learning/templates": "Templates",
  "/content-learning/website": "Website Content",
  "/content-learning/reports": "Reports",
  "/content-learning/auto-messages": "Auto Messages",
  "/content-learning/advertising-banners": "Advertising Banners",
  "/content-learning/forms": "Dynamic Forms",
  "/content-learning/video-lessons": "Video Lessons",
  "/content-learning/online-courses": "Online Courses",
  "/content-learning/online-books": "Online Books",
  "/content-learning/myths-facts": "Myths & Facts",
  "/content-learning/right-wrong": "Right & Wrong",
  "/content-learning/remedies": "Remedies",
  "/content-learning/practice-guides": "Practice Guides",
  "/events-community/events": "Events & Activities",
  "/events-community/forum": "Debate Forum",
  "/events-community/collaborations": "Collaborations",
  "/crm-module/contact-management": "Contact Management",
  "/crm-module/customer-enquiries": "Customer Enquiries",
  "/crm-module/service-requests": "Service Requests",
  "/crm-module/customer-support-tickets": "Customer Support Tickets",
  "/analytics/customer": "Customer Analytics",
  "/analytics/provider": "Provider Analytics",
  "/analytics/referral": "Referral Analytics",
  "/marketing-communication/auto-mailer": "Auto Mailer",
  "/marketing-communication/sms-whatsapp": "SMS / WhatsApp",
  "/marketing-communication/mailing-list": "Mailing List",
  "/files-resources": "Files & Resources",
  "/staff-tasks/staff-management": "Staff Management",
  "/staff-tasks/task-management": "Task Management",
  "/system-settings/dropdown-management": "Dropdown Management",
  "/system-settings/integrations": "Platform Integrations",
  "/system-settings/integrations/payment-gateway": "Payment Gateway Integration",
  "/system-settings/integrations/email-service": "Email Service Integration",
  "/system-settings/integrations/calendar-sync": "Calendar Sync Integration",
  "/system-settings/notification-settings": "Notification Settings",
  "/system-settings/api-integrations": "API Integrations",
  "/system-settings/platform-configuration": "Platform Configuration",
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/users/providers/astrologers/") && !pathname.endsWith("/approvals")) {
    const id = pathname.split("/").pop();
    return id && id !== "astrologers" ? "Astrologer detail" : "Astrologers";
  }
  if (TITLES[pathname]) return TITLES[pathname];

  // Handle nested paths like /users/providers/poojari
  for (const [path, title] of Object.entries(TITLES)) {
    if (path !== "/dashboard" && pathname.startsWith(path + "/")) return title;
  }

  return "Admin";
}

export function AdminTopbar({
  onToggleSidebar,
  sidebarCollapsed,
}: {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}) {
  const pathname = usePathname();
  const title = getPageTitle(pathname);
   const [platform, setPlatform] = useState<string>("All Platforms");

  const handleLogout = () => {
    localStorage.removeItem("astro-admin-auth");
    window.location.href = "/login";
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
              AC
            </div>
            <div className="hidden flex-col text-xs sm:flex">
              <span className="font-semibold text-[#2E5FA3]">Admin Console</span>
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
              {["All Platforms", "Astrology Platform", "Vastu Platform", "Poojari Platform", "Handyman Platform"].map(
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
            <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-secondary px-1 text-[9px] font-semibold text-secondary-foreground">
              28
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-xs font-medium"
              >
                <span className="hidden sm:inline">Admin User</span>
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
              <DropdownMenuItem onSelect={() => handleLogout()}>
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
