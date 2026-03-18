"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useAuthStore } from "@/store/auth";
import {
  getBookingConversation,
  getBookingReport,
  listBookings,
  processRefund,
  updateBooking,
  type AdminBookingListItem,
} from "@/lib/api/admin/bookings";
import type { BookingStatus } from "@/types/backend";

interface BookingRow {
  id: string;
  platform: string;
  status: BookingStatus;
  dateTime: string;
  amount: number;
  paymentStatus: string;
}

const columns: ColumnDef<
  BookingRow & {
    onCancel?: () => void;
    onRefund?: () => void;
    onViewConversation?: () => void;
    onViewReport?: () => void;
  }
>[] = [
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
    accessorKey: "id",
    header: "Booking ID",
  },
  {
    accessorKey: "platform",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Platform
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "dateTime",
    header: "Date/Time",
    cell: ({ row }) => {
      const date = new Date(row.getValue("dateTime"));
      return date.toLocaleString();
    },
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge status={String(row.getValue("status") || "").toUpperCase()} />
    ),
  },
  {
    accessorKey: "paymentStatus",
    header: "Payment Status",
    cell: ({ row }) => (
      <StatusBadge
        status={String(row.getValue("paymentStatus") || "completed").toUpperCase()}
      />
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const booking = row.original;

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
              onClick={() => navigator.clipboard.writeText(booking.id)}
            >
              Copy Booking ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => booking.onCancel?.()}>
              Cancel Booking
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Reassign Provider</DropdownMenuItem>
            <DropdownMenuItem onClick={() => booking.onRefund?.()}>
              Issue Refund
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => booking.onViewConversation?.()}>
              View Conversation
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => booking.onViewReport?.()}>
              View Service Report
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function BookingsPage() {
  const { token } = useAuthStore();

  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [query, setQuery] = useState("");

  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = token;
    if (!t) return;
    const authToken = t;

    async function loadBookings() {
      setIsLoading(true);
      const res = await listBookings(authToken, {
        status: statusFilter === "ALL" ? undefined : (statusFilter.toLowerCase() as BookingStatus),
        dateFrom: dateRange?.from?.toISOString(),
        dateTo: dateRange?.to?.toISOString(),
        page: 1,
        limit: 50,
      });

      if (res.success && res.data) {
        const rows: BookingRow[] = res.data.items.map((item: AdminBookingListItem) => ({
          id: item.bookingId,
          platform: item.platform,
          status: item.status,
          dateTime: item.createdAt,
          amount: (item.pricing as any)?.totalAmount ?? 0,
          paymentStatus: (item.pricing as any)?.paymentStatus ?? "completed",
        }));

        setBookings(rows);
        setError(null);
      } else if (!res.success) {
        setError(res.error?.message || "Failed to load bookings");
      } else {
        setError("Failed to load bookings");
      }

      setIsLoading(false);
    }

    loadBookings();
  }, [token, statusFilter, dateRange]);

  const enhancedBookings: (BookingRow & {
    onCancel?: () => void;
    onRefund?: () => void;
  })[] = bookings.map((b) => ({
    ...b,
    onCancel: async () => {
      if (!token) return;
      const res = await updateBooking(token, b.id, {
        status: "cancelled" as BookingStatus,
      });
      if (res.success) {
        toast.success("Booking cancelled");
        setBookings((prev) =>
          prev.map((row) =>
            row.id === b.id ? { ...row, status: "cancelled" as BookingStatus } : row,
          ),
        );
      } else {
        toast.error(res.error?.message || "Failed to cancel booking");
      }
    },
    onRefund: async () => {
      if (!token) return;
      const res = await processRefund(token, b.id, {
        amount: b.amount,
        reason: "Admin-initiated refund from bookings table",
        deductFromSubscriber: false,
      });
      if (res.success) {
        toast.success("Refund initiated");
      } else {
        toast.error(res.error?.message || "Failed to initiate refund");
      }
    },
    onViewConversation: async () => {
      if (!token) return;
      const res = await getBookingConversation(token, b.id, { page: 1, limit: 20 });
      if (res.success && res.data) {
        toast.info(
          `Loaded ${res.data.messages.length} messages for booking ${b.id} (chat ${res.data.chatId})`,
        );
      } else {
        toast.error("error" in res ? res.error?.message ?? "Failed to load conversation" : "Failed to load conversation");
      }
    },
    onViewReport: async () => {
      if (!token) return;
      const res = await getBookingReport(token, b.id);
      if (res.success && res.data) {
        toast.info(
          `Report status: ${res.data.status}${
            res.data.feedback?.rating ? `, rating ${res.data.feedback.rating}` : ""
          }`,
        );
      } else {
        toast.error("error" in res ? res.error?.message ?? "Failed to load report" : "Failed to load report");
      }
    },
  }));

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Customer Availed Services
        </h2>
        <p className="text-sm text-muted-foreground">
          View and manage all customer services.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={enhancedBookings}
        filterColumnAccessor="id"
        filterPlaceholder="Filter by Booking ID..."
        filterValue={query}
        onFilterValueChange={setQuery}
        toolbar={
          <ListToolbar
            query={query}
            onQueryChange={setQuery}
            queryPlaceholder="Search by customer name..."
            filters={
              <>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[140px] h-9 text-xs">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All statuses</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[200px] h-9 justify-start text-left font-normal text-xs",
                        !dateRange && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                      {dateRange?.from ? (
                        dateRange.to ? (
                          `${format(dateRange.from, "LLL dd")} - ${format(dateRange.to, "LLL dd")}`
                        ) : (
                          format(dateRange.from, "LLL dd")
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange?.from}
                      selected={dateRange}
                      onSelect={setDateRange}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </>
            }
            actions={
              <div className="flex items-center gap-2">
                {isLoading && (
                  <span className="text-[11px] text-muted-foreground">Loading...</span>
                )}
                {error && (
                  <span className="text-[11px] text-red-500">{error}</span>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const header = [
                      "Booking ID",
                      "Platform",
                      "Status",
                      "Date/Time",
                      "Amount",
                      "Payment Status",
                    ];
                    const rows = enhancedBookings.map((b) => [
                      b.id,
                      b.platform,
                      b.status,
                      b.dateTime,
                      b.amount,
                      b.paymentStatus,
                    ]);
                    const csv = [header, ...rows]
                      .map((r) =>
                        r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","),
                      )
                      .join("\n");
                    const blob = new Blob([csv], {
                      type: "text/csv;charset=utf-8;",
                    });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute("download", "bookings.csv");
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                  }}
                >
                  Export CSV
                </Button>
              </div>
            }
          />
        }
      />
    </div>
  );
}
