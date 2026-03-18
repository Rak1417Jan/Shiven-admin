"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";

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
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { listUsers } from "@/lib/api/admin/users";
import type { UserStatus } from "@/types/backend";

interface CustomerRow {
  userId: string;
  name: string;
  email: string;
  phone: string;
  walletBalance: number;
  bookingCount: number;
  status: UserStatus;
}

const columns: ColumnDef<CustomerRow>[] = [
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
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "walletBalance",
    header: () => <div className="text-right">Wallet Balance</div>,
    cell: ({ row }) => {
      const amount = row.getValue<number>("walletBalance");
      const formatted = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(amount ?? 0);

      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "bookingCount",
    header: () => <div className="text-right">Bookings</div>,
    cell: ({ row }) => {
      const count = row.getValue<number>("bookingCount");
      return <div className="text-right font-medium">{count ?? 0}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const customer = row.original;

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
              onClick={() => navigator.clipboard.writeText(customer.userId)}
            >
              Copy Customer ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Profile</DropdownMenuItem>
            <DropdownMenuItem>View Booking History</DropdownMenuItem>
            <DropdownMenuItem>View Wallet</DropdownMenuItem>
            <DropdownMenuItem>View Subscriptions</DropdownMenuItem>
            <DropdownMenuItem>Disable Account</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<CustomerRow[]>([]);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchCustomers = async () => {
      if (!token) return;
      setLoading(true);
      const res = await listUsers(token, { role: "customer", page: 1, limit: 50 });
      if (res.success) {
        const payload: any = (res as any).data;
        const rows: CustomerRow[] = payload.users.map((u: any) => ({
          userId: u.userId,
          name:
            u.profile?.displayName ||
            `${u.profile?.firstName ?? ""} ${u.profile?.lastName ?? ""}`.trim() ||
            u.email,
          email: u.email,
          phone: u.phone,
          walletBalance: u.wallet?.balance ?? 0,
          bookingCount: u.stats?.bookingCount ?? 0,
          status: u.status,
        }));
        setItems(rows);
      } else {
        setItems([]);
      }
      setLoading(false);
    };

    fetchCustomers();
  }, [token]);

  const filtered = useMemo(
    () =>
      items.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.email.toLowerCase().includes(query.toLowerCase())
      ),
    [items, query]
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Customers
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage customer profiles and activity.
        </p>
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        filterColumnAccessor="name"
        filterPlaceholder="Filter customers by name..."
        filterValue={query}
        onFilterValueChange={setQuery}
        toolbar={
          <ListToolbar
            query={query}
            onQueryChange={setQuery}
            queryPlaceholder="Search by name…"
            actions={
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const header = "userId,name,email,phone\n";
                  const rows = filtered
                    .map((c) => `${c.userId},${c.name},${c.email},${c.phone}`)
                    .join("\n");
                  const blob = new Blob([header + rows], {
                    type: "text/csv;charset=utf-8",
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "customers.csv";
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Download CSV
              </Button>
            }
          />
        }
      />
    </div>
  );
}

