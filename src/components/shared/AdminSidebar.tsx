"use client";

import {
  LayoutDashboard,
  Shield,
  UserSquare2,
  Users,
  CreditCard,
  List,
  FileText,
  Plug,
  Coins,
  BarChart3,
  Star,
  Undo2,
  FileSignature,
  MessageSquare,
  MessageCircle,
  Calendar,
  BookOpenCheck,
  Mail,
  Contact,
  Bell,
  Folder,
  Wallet,
  MessageCircleMore,
  ShoppingBag,
  HelpCircle,
  Newspaper,
  FolderOpen,
  Settings,
  LogOut,
} from "lucide-react";

import { SideNav, type NavItem } from "@/components/shared/AppShell";
import { cn } from "@/lib/utils";

const items: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    href: "/staff-tasks/staff-management",
    label: "Staff & Task Management",
    icon: <Shield className="h-4 w-4" />,
  },
  {
    href: "/subscriber-profiles",
    label: "Subscriber Profile Management",
    icon: <UserSquare2 className="h-4 w-4" />,
  },
  {
    href: "/subscribers",
    label: "Subscriber Management",
    icon: <Users className="h-4 w-4" />,
  },
  {
    href: "/subscriptions/provider-plans",
    label: "Manage Subscribers Plans",
    icon: <CreditCard className="h-4 w-4" />,
  },
  {
    href: "/system-settings/dropdown-management",
    label: "Dropdown Management",
    icon: <List className="h-4 w-4" />,
  },
  {
    href: "/templates",
    label: "Templates Management",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    href: "/system-settings/integrations",
    label: "3rd Party Apps Integration",
    icon: <Plug className="h-4 w-4" />,
  },
  {
    href: "/revenue-wallet/payouts",
    label: "Manage Subscriber Payment",
    icon: <Coins className="h-4 w-4" />,
  },
  {
    href: "/reports",
    label: "Reports & Graphs",
    icon: <BarChart3 className="h-4 w-4" />,
  },
  {
    href: "/reviews",
    label: "Star Rating, Review, Feedback",
    icon: <Star className="h-4 w-4" />,
  },
  {
    href: "/queries-requests",
    label: "Revert to Queries & Requests",
    icon: <Undo2 className="h-4 w-4" />,
  },
  {
    href: "/dynamic-forms",
    label: "Dynamic Forms",
    icon: <FileSignature className="h-4 w-4" />,
  },
  {
    href: "/events-community/forum",
    label: "Delegate Forum",
    icon: <MessageSquare className="h-4 w-4" />,
  },
  {
    href: "/events-community/collaborations",
    label: "Collaborations",
    icon: <MessageCircle className="h-4 w-4" />,
  },
  {
    href: "/contributions",
    label: "Contributions",
    icon: <Users className="h-4 w-4" />,
  },
  {
    href: "/content-learning",
    label: "Learning",
    icon: <BookOpenCheck className="h-4 w-4" />,
  },
  {
    href: "/panchang-crm",
    label: "Panchang CRM",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    href: "/algorithm",
    label: "Algorithm",
    icon: <Settings className="h-4 w-4" />,
  },
  {
    href: "/contact-developer",
    label: "Contact Developer",
    icon: <HelpCircle className="h-4 w-4" />,
  },
  {
    href: "/events",
    label: "Events & Activities",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    href: "/marketing-communication/auto-mailer",
    label: "Auto-Mailer System",
    icon: <Mail className="h-4 w-4" />,
  },
  {
    href: "/marketing-communication/mailing-list",
    label: "Mailing List",
    icon: <List className="h-4 w-4" />,
  },
  {
    href: "/crm-module/contact-management",
    label: "Contact Management",
    icon: <Contact className="h-4 w-4" />,
  },
  {
    href: "/notifications",
    label: "Notification",
    icon: <Bell className="h-4 w-4" />,
  },
  {
    href: "/files-resources",
    label: "Files & Folder",
    icon: <Folder className="h-4 w-4" />,
  },
  {
    href: "/revenue-wallet/wallet",
    label: "Digital Wallet",
    icon: <Wallet className="h-4 w-4" />,
  },
  {
    href: "/feedback",
    label: "Feedback",
    icon: <MessageCircleMore className="h-4 w-4" />,
  },
  {
    href: "/marketing-communication/sms-whatsapp",
    label: "SMS / WhatsApp Integration",
    icon: <MessageCircle className="h-4 w-4" />,
  },
  {
    href: "/retail",
    label: "Retail Sales",
    icon: <ShoppingBag className="h-4 w-4" />,
  },
  {
    href: "/enquiries",
    label: "Enquiry Management",
    icon: <HelpCircle className="h-4 w-4" />,
  },
  {
    href: "/updates",
    label: "Update - Review, Clients List",
    icon: <Newspaper className="h-4 w-4" />,
  },
  {
    href: "/resources",
    label: "Resources",
    icon: <FolderOpen className="h-4 w-4" />,
  },
  {
    href: "/logout",
    label: "Logout",
    icon: <LogOut className="h-4 w-4" />,
  },
];

export function AdminSidebar({
  className,
  collapsed = false,
}: {
  className?: string;
  collapsed?: boolean;
}) {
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

