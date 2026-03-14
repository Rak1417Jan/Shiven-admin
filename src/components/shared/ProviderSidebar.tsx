import {
  CalendarDays,
  Coins,
  LayoutDashboard,
  NotebookPen,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

import { SideNav, type NavItem } from "@/components/shared/AppShell";

const items: NavItem[] = [
  { href: "/provider/dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/provider/bookings", label: "Bookings", icon: <CalendarDays className="h-4 w-4" /> },
  { href: "/provider/schedule", label: "Schedule", icon: <NotebookPen className="h-4 w-4" /> },
  { href: "/provider/clients", label: "Clients", icon: <Users className="h-4 w-4" /> },
  { href: "/provider/earnings", label: "Earnings", icon: <Coins className="h-4 w-4" /> },
  { href: "/provider/profile", label: "Profile", icon: <Sparkles className="h-4 w-4" /> },
  { href: "/provider/settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export function ProviderSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar md:block">
      <div className="flex h-14 items-center border-b px-4">
        <div className="font-heading text-sm font-bold">Provider</div>
      </div>
      <div className="p-3">
        <SideNav items={items} />
      </div>
    </aside>
  );
}

