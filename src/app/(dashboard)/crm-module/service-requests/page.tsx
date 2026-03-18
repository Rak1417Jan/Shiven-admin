"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { PageHeader } from "@/components/shared/PageHeader";
import { useAuthStore } from "@/store/auth";
import { listServiceRequests } from "@/lib/api/admin/serviceRequests";

type ServiceRequestRow = { id: string; subject: string; customerName: string; status: string; createdAt: string };

const columns: ColumnDef<ServiceRequestRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "subject",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Subject
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "customerName",
    header: "Customer",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    accessorKey: "createdAt",
    header: "Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"));
      return date.toLocaleDateString();
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const query = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(query.id)}>Copy Request ID</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Assign staff (demo)")}>Assign Staff</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Change status (demo)")}>Change Status</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.success("Resolve request (demo)")}>Resolve Request</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function ServiceRequestsPage() {
  const { token } = useAuthStore();
  const [rows, setRows] = useState<ServiceRequestRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listServiceRequests(token, { limit: 100 })
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data as { items?: any[]; requests?: any[] };
          const list = d.items ?? d.requests ?? [];
          setRows(
            list.map((r: any) => ({
              id: r.id ?? r.requestId ?? "",
              subject: r.subject ?? r.type ?? "—",
              customerName: r.userId ?? "—",
              status: r.status ?? "open",
              createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : "",
            })),
          );
        } else {
          setRows([]);
        }
      })
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Service Requests"
        breadcrumb={[{ label: "Home", href: "/dashboard" }, { label: "Service Requests" }]}
      />
      <p className="text-sm text-muted-foreground">Manage customer service requests and support tickets.</p>
      {loading && <p className="text-xs text-muted-foreground">Loading…</p>}
      <DataTable
        columns={columns}
        data={rows}
        filterColumnAccessor="subject"
        filterPlaceholder="Filter requests by subject..."
      />
    </div>
  );
}
