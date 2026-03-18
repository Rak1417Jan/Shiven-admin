export type HeaderLink = {
  label: string;
  href: string;
};

export type SidebarItemRaw = {
  href: string;
  label: string;
  iconKey: string;
};

const FLAGS = {
  showContactDeveloper: false,
} as const;

export function getSidebarNavItemsRaw(): SidebarItemRaw[] {
  const items: SidebarItemRaw[] = [
    { href: "/dashboard", label: "Dashboard", iconKey: "dashboard" },
    { href: "/staff-tasks/staff-management", label: "Staff & Task Management", iconKey: "shield" },
    { href: "/subscriber-profiles", label: "Subscriber Profile Management", iconKey: "subscriberProfile" },
    { href: "/subscribers", label: "Subscriber Management", iconKey: "users" },
    { href: "/users/customers", label: "Customer Management", iconKey: "users" },
    { href: "/plans", label: "Manage Subscribers Plans", iconKey: "plans" },
    { href: "/system-settings/dropdown-management", label: "Dropdown Management", iconKey: "dropdowns" },
    { href: "/templates", label: "Templates Management", iconKey: "templates" },
    { href: "/system-settings/integrations", label: "3rd Party Apps Integration", iconKey: "integrations" },
    { href: "/bookings", label: "Customer Availed Services", iconKey: "calendar" },
    { href: "/revenue/overview", label: "Revenue Overview", iconKey: "reports" },
    { href: "/revenue-wallet/payouts", label: "Manage Subscriber Payment", iconKey: "payments" },
    { href: "/reports", label: "Reports & Graphs", iconKey: "reports" },
    { href: "/reviews", label: "Star Rating, Review, Feedback", iconKey: "reviews" },
    { href: "/crm-module/service-requests", label: "Revert to Queries & Requests", iconKey: "revert" },
    { href: "/dynamic-forms", label: "Dynamic Forms", iconKey: "forms" },
    { href: "/events-community/forum", label: "Delegate Forum", iconKey: "forum" },
    { href: "/events-community/collaborations", label: "Collaborations", iconKey: "collaborations" },
    { href: "/contributions", label: "Contributions", iconKey: "users" },
    { href: "/content-learning", label: "Learning", iconKey: "learning" },
    { href: "/panchang-crm", label: "Panchang CRM", iconKey: "panchang" },
    { href: "/algorithm", label: "Algorithm", iconKey: "algorithm" },
    ...(FLAGS.showContactDeveloper
      ? [{ href: "/contact-developer", label: "Contact Developer", iconKey: "contactDeveloper" }]
      : []),
    { href: "/events", label: "Events & Activities", iconKey: "events" },
    { href: "/marketing-communication/auto-mailer", label: "Auto-Mailer System", iconKey: "automailer" },
    { href: "/marketing-communication/mailing-list", label: "Mailing List", iconKey: "dropdowns" },
    { href: "/crm-module/contact-management", label: "Contact Management", iconKey: "contact" },
    { href: "/notifications", label: "Notification", iconKey: "notification" },
    { href: "/files-resources", label: "Files & Folder", iconKey: "files" },
    { href: "/revenue-wallet/wallet", label: "Digital Wallet", iconKey: "wallet" },
    { href: "/feedback", label: "Feedback", iconKey: "feedback" },
    { href: "/marketing-communication/sms-whatsapp", label: "SMS / WhatsApp Integration", iconKey: "sms" },
    { href: "/retail", label: "Retail Sales", iconKey: "retail" },
    { href: "/enquiries", label: "Enquiry Management", iconKey: "contactDeveloper" },
    { href: "/updates", label: "Update - Review, Clients List", iconKey: "updates" },
    { href: "/resources", label: "Resources", iconKey: "resources" },
    { href: "/logout", label: "Logout", iconKey: "logout" },
  ];
  return items;
}

export function getHeaderCategories(): HeaderLink[] {
  return [
    { label: "Events & Activities", href: "/events" },
    { label: "Delegate Forum", href: "/events-community/forum" },
    { label: "Collaborations", href: "/events-community/collaborations" },
    { label: "Contributions", href: "/contributions" },
    { label: "Learning", href: "/content-learning" },
    { label: "Panchang CRM", href: "/panchang-crm" },
    { label: "Algorithm", href: "/algorithm" },
    ...(FLAGS.showContactDeveloper ? [{ label: "Contact Developer", href: "/contact-developer" }] : []),
    { label: "Auto-Mailer System", href: "/marketing-communication/auto-mailer" },
    { label: "Mailing List", href: "/marketing-communication/mailing-list" },
    { label: "Contact Management", href: "/crm-module/contact-management" },
    { label: "Notification", href: "/notifications" },
    { label: "Files & Folder", href: "/files-resources" },
    { label: "Digital Wallet", href: "/revenue-wallet/wallet" },
    { label: "Feedback", href: "/feedback" },
    { label: "SMS/WhatsApp Integration", href: "/marketing-communication/sms-whatsapp" },
    { label: "Retail Sales", href: "/retail" },
    { label: "Enquiry Management", href: "/enquiries" },
    { label: "Update - Review, Clients List", href: "/updates" },
    { label: "Resources", href: "/resources" },
    { label: "Logout", href: "/logout" },
  ];
}

const ROUTE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/notifications": "Notification",
  "/staff-tasks/staff-management": "Staff & Task Management",
  "/subscriber-profiles": "Subscriber Profile Management",
  "/subscribers": "Subscriber Management",
  "/users/customers": "Customer Management",
  "/plans": "Manage Subscribers Plans",
  "/system-settings/dropdown-management": "Dropdown Management",
  "/templates": "Templates Management",
  "/system-settings/integrations": "3rd Party Apps Integration",
  "/revenue-wallet/payouts": "Manage Subscriber Payment",
  "/revenue/overview": "Revenue Overview",
  "/bookings": "Customer Availed Services",
  "/reports": "Reports & Graphs",
  "/reviews": "Star Rating, Review, Feedback",
  "/queries-requests": "Revert to Queries & Requests",
  "/crm-module/service-requests": "Service Requests",
  "/dynamic-forms": "Dynamic Forms",
  "/events-community/forum": "Delegate Forum",
  "/events-community/collaborations": "Collaborations",
  "/contributions": "Contributions",
  "/content-learning": "Learning",
  "/panchang-crm": "Panchang CRM",
  "/algorithm": "Algorithm",
  "/events": "Events & Activities",
  "/marketing-communication/auto-mailer": "Auto-Mailer System",
  "/marketing-communication/mailing-list": "Mailing List",
  "/crm-module/contact-management": "Contact Management",
  "/files-resources": "Files & Folder",
  "/revenue-wallet/wallet": "Digital Wallet",
  "/feedback": "Feedback",
  "/marketing-communication/sms-whatsapp": "SMS / WhatsApp Integration",
  "/retail": "Retail Sales",
  "/enquiries": "Enquiry Management",
  "/updates": "Update - Review, Clients List",
  "/resources": "Resources",
  "/logout": "Logout",
};

export function getPageTitleFromRegistry(pathname: string): string {
  if (ROUTE_TITLES[pathname]) return ROUTE_TITLES[pathname];
  for (const [route, title] of Object.entries(ROUTE_TITLES)) {
    if (route !== "/dashboard" && pathname.startsWith(route + "/")) return title;
  }
  return "Admin";
}
