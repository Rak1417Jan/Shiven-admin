import type { StaffMember } from "@/types/admin";

export const mockStaff: StaffMember[] = [
  { id: "adm-1", name: "Admin User", email: "admin@example.com", role: "ADMIN", status: "ACTIVE", lastLogin: "2025-02-25T10:00:00Z" },
  { id: "adm-2", name: "Ops Manager", email: "ops@example.com", role: "ADMIN", status: "ACTIVE", lastLogin: "2025-02-24T15:30:00Z" },
  { id: "adm-3", name: "Support Lead", email: "support@example.com", role: "ADMIN", status: "DEACTIVATED" },
];
