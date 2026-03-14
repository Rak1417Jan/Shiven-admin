"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { StaffMember } from "@/types/admin";

type StaffRow = Omit<StaffMember, "role" | "status"> & {
  role: string;
  status: string;
  phone?: string;
  platforms?: string[];
  tasksAssigned?: number;
};

const mockStaff: StaffRow[] = [
  {
    id: "ST001",
    name: "Amit Sharma",
    email: "amit.sharma@platform.com",
    role: "Super Admin",
    status: "Active",
    lastLogin: new Date().toISOString(),
    phone: "+91 98765 43211",
    platforms: ["All Platforms"],
  },
  {
    id: "ST002",
    name: "Priya Mehta",
    email: "priya.mehta@platform.com",
    role: "Content Manager",
    status: "Active",
    lastLogin: new Date().toISOString(),
    phone: "+91 98765 43212",
    platforms: ["Astrology", "Vastu"],
  },
  {
    id: "ST003",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@platform.com",
    role: "Subscriber Manager",
    status: "Active",
    lastLogin: new Date().toISOString(),
    phone: "+91 98765 43213",
    platforms: ["All Platforms"],
  },
  {
    id: "ST004",
    name: "Sunita Patel",
    email: "sunita.patel@platform.com",
    role: "Finance Admin",
    status: "Active",
    lastLogin: new Date().toISOString(),
    phone: "+91 98765 43214",
    platforms: ["All Platforms"],
  },
  {
    id: "ST005",
    name: "Vikram Singh",
    email: "vikram.singh@platform.com",
    role: "Support Staff",
    status: "On Leave",
    lastLogin: new Date().toISOString(),
    phone: "+91 98765 43215",
    platforms: ["Handyman", "Poojari"],
  },
];

const columns: ColumnDef<StaffRow>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "platforms",
    header: "Platform Access",
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {(row.getValue("platforms") as string[]).join(", ")}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    accessorKey: "lastLogin",
    header: "Last Active",
    cell: () => <span className="text-xs text-muted-foreground">5 min ago</span>,
  },
  {
    accessorKey: "tasksAssigned",
    header: "Tasks Assigned",
    cell: ({ row }) => (
      <span className="text-xs font-medium text-foreground">
        {row.getValue("tasksAssigned") ?? 0}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <Button variant="ghost" size="icon" className="h-7 w-7">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    ),
  },
];

export default function StaffManagementPage() {
  const rows: StaffRow[] = mockStaff.map((staff, index) => ({
    ...staff,
    tasksAssigned: [3, 5, 2, 4, 0][index] ?? 0,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff & Task Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Staff & Task Management" },
        ]}
        primaryActionLabel="+ Add New Staff"
        onPrimaryAction={() => undefined}
      />

      <Card>
        <CardHeader>
          <CardTitle>Staff List</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Search staff by name, email or role..."
          />
        </CardContent>
      </Card>
    </div>
  );
}

