"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/shared/DataTable";
import { mockCategoryPerformance, mockAstrologers } from "@/data/mock";
import { CategoryPerformance, Astrologer } from "@/types/admin";

const mockSummary = {
  grossRevenue: 5420000,
  platformCommission: 1084000,
  astrologerPayouts: 4336000,
  netRevenue: 1084000,
};

function formatRevenue(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${(n / 1000).toFixed(0)}K`;
}

const categoryColumns: ColumnDef<CategoryPerformance>[] = [
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "revenue",
    header: () => <div className="text-right">Revenue</div>,
    cell: ({ row }) => {
      const revenue = parseFloat(row.getValue("revenue"));
      return <div className="text-right font-medium">{formatRevenue(revenue)}</div>;
    },
  },
  {
    accessorKey: "growth",
    header: () => <div className="text-right">Growth</div>,
    cell: ({ row }) => <div className="text-right">{row.getValue("growth") ?? "-"}</div>,
  },
];

const providerRevenueColumns: ColumnDef<Astrologer>[] = [
  {
    accessorKey: "name",
    header: "Provider Name",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "totalBookings",
    header: () => <div className="text-right">Total Bookings</div>,
    cell: ({ row }) => (
      <div className="text-right">{row.getValue("totalBookings")}</div>
    ),
  },
  {
    accessorKey: "revenue", // Placeholder for actual revenue field if added to Astrologer type
    header: () => <div className="text-right">Revenue</div>,
    cell: ({ row }) => {
      // This is a placeholder; actual revenue would come from backend data
      const revenue = row.original.totalBookings * 500; // Example calculation
      return <div className="text-right font-medium">{formatRevenue(revenue)}</div>;
    },
  },
];

export default function RevenueOverviewPage() {
  const [range, setRange] = useState("30");

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">Revenue Overview</h2>
          <p className="text-sm text-muted-foreground">Platform revenue and reports</p>
        </div>
        <div className="flex gap-2">
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => window.print()}>
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Gross Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatRevenue(mockSummary.grossRevenue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Platform Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatRevenue(mockSummary.platformCommission)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Astrologer Payouts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatRevenue(mockSummary.astrologerPayouts)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatRevenue(mockSummary.netRevenue)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue by Category Table */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={categoryColumns}
            data={mockCategoryPerformance}
            filterColumnAccessor="category"
            filterPlaceholder="Filter by category..."
          />
        </CardContent>
      </Card>

      {/* Revenue by Provider Table (Placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue by Provider</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={providerRevenueColumns}
            data={mockAstrologers} // Using astrologers mock for now
            filterColumnAccessor="name"
            filterPlaceholder="Filter by provider..."
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Revenue Trends</CardTitle>
          <p className="text-sm text-muted-foreground">Placeholder chart (static)</p>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-muted-foreground">
            Line chart — use Recharts when backend is ready
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
