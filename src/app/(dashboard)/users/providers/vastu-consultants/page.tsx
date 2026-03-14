"use client";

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
import { mockAstrologers } from "@/data/mock/astrologers"; // Using astrologers mock for structure
import { Astrologer } from "@/types/admin"; // Using Astrologer type for structure

const columns: ColumnDef<Astrologer>[] = [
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
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "rating",
    header: () => <div className="text-right">Rating</div>,
    cell: ({ row }) => <div className="text-right">{row.getValue("rating")} ⭐</div>,
  },
  {
    accessorKey: "totalBookings",
    header: () => <div className="text-right">Bookings</div>,
    cell: ({ row }) => {
      const bookings = parseFloat(row.getValue("totalBookings"));
      return <div className="text-right font-medium">{bookings.toLocaleString()}</div>;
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
      const provider = row.original;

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
              onClick={() => navigator.clipboard.writeText(provider.id)}
            >
              Copy Provider ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Profile</DropdownMenuItem>
            <DropdownMenuItem>View Ratings</DropdownMenuItem>
            <DropdownMenuItem>View Earnings</DropdownMenuItem>
            <DropdownMenuItem>Suspend Account</DropdownMenuItem>
            <DropdownMenuItem>Reset Credentials</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function VastuConsultantsPage() {
  // Placeholder: filter mockAstrologers to simulate Vastu Consultants data
  const vastuConsultants = mockAstrologers.filter(provider => provider.category === "Vastu Consultant");

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Vastu Consultants Service Providers
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage Vastu Consultants service providers.
        </p>
      </div>
      <DataTable
        columns={columns}
        data={vastuConsultants}
        filterColumnAccessor="name"
        filterPlaceholder="Filter Vastu Consultants by name..."
      />
    </div>
  );
}
