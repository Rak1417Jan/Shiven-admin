"use client";

import { useEffect, useMemo, useState } from "react";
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
import { useAuthStore } from "@/store/auth";
import {
  listSupportTickets,
  updateSupportTicket,
  type AdminSupportTicketListItem,
} from "@/lib/api/admin/supportTickets";

type SupportTicketRow = AdminSupportTicketListItem & {
  customerName?: string;
  assignedStaff?: string;
  priority?: string;
  onAssign?: () => void;
  onChangeStatus?: () => void;
  onClose?: () => void;
};

const columns: ColumnDef<SupportTicketRow>[] = [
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
    accessorKey: "assignedStaff",
    header: "Assigned Staff",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <StatusBadge status={row.getValue("priority")} />,
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"));
      return date.toLocaleDateString();
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const ticket = row.original;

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
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(ticket.ticketId)}
            >
              Copy Ticket ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => ticket.onAssign?.()}>
              Assign Staff
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => ticket.onChangeStatus?.()}>
              Change Status
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Add Notes</DropdownMenuItem>
            <DropdownMenuItem onClick={() => ticket.onClose?.()}>
              Close Ticket
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function CustomerSupportTicketsPage() {
  const { token } = useAuthStore();
  const [items, setItems] = useState<SupportTicketRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    const load = async () => {
      setLoading(true);
      const res = await listSupportTickets(token, {
        status: statusFilter === "all" ? undefined : statusFilter,
        page: 1,
        limit: 50,
      });
      if (res.success && res.data) {
        const rows: SupportTicketRow[] = res.data.tickets.map((t) => ({
          ...t,
          customerName: t.userId,
          assignedStaff: t.assigneeId ?? "-",
          onAssign: async () => {
            if (!token) return;
            const r = await updateSupportTicket(token, t.ticketId, {
              assigneeId: t.assigneeId || "auto-assigned",
              status: "in_progress",
            });
            if (r.success) {
              toast.success("Ticket assigned");
              setItems((prev) =>
                prev.map((row) =>
                  row.ticketId === t.ticketId
                    ? { ...row, status: "in_progress", assigneeId: r.data.assigneeId }
                    : row,
                ),
              );
            } else {
              toast.error(r.error?.message || "Failed to assign ticket");
            }
          },
          onChangeStatus: async () => {
            if (!token) return;
            const newStatus = t.status === "open" ? "in_progress" : "resolved";
            const r = await updateSupportTicket(token, t.ticketId, {
              status: newStatus as any,
            });
            if (r.success) {
              toast.success("Ticket status updated");
              setItems((prev) =>
                prev.map((row) =>
                  row.ticketId === t.ticketId ? { ...row, status: newStatus } : row,
                ),
              );
            } else {
              toast.error(r.error?.message || "Failed to change status");
            }
          },
          onClose: async () => {
            if (!token) return;
            const r = await updateSupportTicket(token, t.ticketId, {
              status: "closed",
            });
            if (r.success) {
              toast.success("Ticket closed");
              setItems((prev) =>
                prev.map((row) =>
                  row.ticketId === t.ticketId ? { ...row, status: "closed" } : row,
                ),
              );
            } else {
              toast.error(r.error?.message || "Failed to close ticket");
            }
          },
        }));
        setItems(rows);
        setError(null);
      } else if (!res.success) {
        setItems([]);
        setError(res.error?.message || "Failed to load tickets");
      } else {
        setItems([]);
        setError("Failed to load tickets");
      }
      setLoading(false);
    };
    load();
  }, [token, statusFilter]);

  const filtered = useMemo(
    () => items,
    [items],
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Customer Support Tickets
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage customer support tickets and track their resolution.
        </p>
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        filterColumnAccessor="subject"
        filterPlaceholder="Filter tickets by subject..."
        toolbar={
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground">Status:</span>
              <select
                className="h-8 rounded-md border border-[#C8D0DC] px-2 text-xs"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              {loading && (
                <span className="text-[11px] text-muted-foreground">Loading…</span>
              )}
              {error && <span className="text-[11px] text-red-500">{error}</span>}
            </div>
          </div>
        }
      />
    </div>
  );
}
