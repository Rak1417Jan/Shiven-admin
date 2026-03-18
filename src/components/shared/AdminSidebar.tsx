"use client";

import React from "react";
import {
  BarChart3,
  Bell,
  BookOpenCheck,
  Calendar,
  Coins,
  Contact,
  CreditCard,
  FileSignature,
  FileText,
  Folder,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  List,
  LogOut,
  Mail,
  MessageCircle,
  MessageCircleMore,
  MessageSquare,
  Newspaper,
  Plug,
  Settings,
  Shield,
  ShoppingBag,
  Star,
  Undo2,
  Users,
  UserSquare2,
  Wallet,
} from "lucide-react";

import { SideNav, type NavItem } from "@/components/shared/AppShell";
import { cn } from "@/lib/utils";
import { getSidebarNavItemsRaw } from "@/config/navigation";

const ICON_MAP: Record<string, React.ReactNode> = {
  dashboard: <LayoutDashboard className="h-4 w-4" />,
  shield: <Shield className="h-4 w-4" />,
  subscriberProfile: <UserSquare2 className="h-4 w-4" />,
  users: <Users className="h-4 w-4" />,
  plans: <CreditCard className="h-4 w-4" />,
  dropdowns: <List className="h-4 w-4" />,
  templates: <FileText className="h-4 w-4" />,
  integrations: <Plug className="h-4 w-4" />,
  payments: <Coins className="h-4 w-4" />,
  reports: <BarChart3 className="h-4 w-4" />,
  reviews: <Star className="h-4 w-4" />,
  revert: <Undo2 className="h-4 w-4" />,
  forms: <FileSignature className="h-4 w-4" />,
  forum: <MessageSquare className="h-4 w-4" />,
  collaborations: <MessageCircle className="h-4 w-4" />,
  learning: <BookOpenCheck className="h-4 w-4" />,
  panchang: <Calendar className="h-4 w-4" />,
  algorithm: <Settings className="h-4 w-4" />,
  contactDeveloper: <HelpCircle className="h-4 w-4" />,
  events: <Calendar className="h-4 w-4" />,
  automailer: <Mail className="h-4 w-4" />,
  contact: <Contact className="h-4 w-4" />,
  notification: <Bell className="h-4 w-4" />,
  files: <Folder className="h-4 w-4" />,
  wallet: <Wallet className="h-4 w-4" />,
  feedback: <MessageCircleMore className="h-4 w-4" />,
  sms: <MessageCircle className="h-4 w-4" />,
  retail: <ShoppingBag className="h-4 w-4" />,
  updates: <Newspaper className="h-4 w-4" />,
  resources: <FolderOpen className="h-4 w-4" />,
  logout: <LogOut className="h-4 w-4" />,
};

function toNavItems(raw: { href: string; label: string; iconKey: string }[]): NavItem[] {
  return raw.map((item) => ({
    href: item.href,
    label: item.label,
    icon: ICON_MAP[item.iconKey] ?? null,
  }));
}

export function AdminSidebar({
  className,
  collapsed = false,
}: {
  className?: string;
  collapsed?: boolean;
}) {
  const items: NavItem[] = React.useMemo(
    () => toNavItems(getSidebarNavItemsRaw()),
    []
  );

  return (
    <aside
      className={cn(
        "shrink-0 border-r bg-sidebar transition-all duration-200",
        collapsed ? "w-16" : "w-60",
        className
      )}
    >
      <div className="flex h-14 items-center border-b px-4">
        <span className="font-heading text-sm font-bold">Admin</span>
      </div>
      <div className="p-3">
        <SideNav items={items} />
      </div>
    </aside>
  );
}
