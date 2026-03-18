"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/store/auth";
import { getRevenueReport } from "@/lib/api/admin/analytics";

type TransactionRow = {
  id: string;
  date: string;
  source: string;
  type: string;
  description: string;
  amount: number;
  status: string;
};

const columns: ColumnDef<TransactionRow>[] = [
  { accessorKey: "id", header: "Txn ID" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "source", header: "Source" },
  { accessorKey: "type", header: "Revenue Type" },
  { accessorKey: "description", header: "Description" },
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
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
];

export default function RevenueOverviewPage() {
  const { token } = useAuthStore();

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [groupBy, setGroupBy] = useState<"day" | "week" | "month">("day");
  const [platformFilter, setPlatformFilter] = useState<string>("all");

  const [summaryTotal, setSummaryTotal] = useState<number | null>(null);
  const [transactionCount, setTransactionCount] = useState<number | null>(null);
  const [chartData, setChartData] = useState<
    { id: string; date: string; source: string; type: string; description: string; amount: number; status: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    const fetchReport = async () => {
      setLoading(true);
      const now = new Date();
      const from = new Date();
      from.setDate(now.getDate() - 30);
      const res = await getRevenueReport(token, {
        from: from.toISOString().slice(0, 10),
        to: now.toISOString().slice(0, 10),
        groupBy,
        platform: platformFilter === "all" ? undefined : (platformFilter as "astrology" | "vastu" | "poojari" | "handyman"),
      });

      if (res.success && res.data) {
        setSummaryTotal(res.data.summary.totalRevenue ?? null);
        setTransactionCount(res.data.summary.transactionCount ?? null);

        const rows: TransactionRow[] = (res.data.chartData || []).map(
          (item: any, index: number) => ({
            id: `${item.date || item.week || item.month || "row"}-${index}`,
            date: item.date || item.week || item.month || "-",
            source: platformFilter === "all" ? "All Platforms" : platformFilter,
            type: "Revenue",
            description: "Aggregated revenue",
            amount: item.amount ?? 0,
            status: "Completed",
          }),
        );

        setChartData(rows);
        setError(null);
      } else if (!res.success) {
        setError(res.error?.message || "Failed to load revenue report");
        setChartData([]);
      } else {
        setError("Failed to load revenue report");
        setChartData([]);
      }

      setLoading(false);
    };

    fetchReport();
  }, [token, groupBy, platformFilter]);

  const filteredData = useMemo(
    () =>
      chartData.filter((t) => {
        if (typeFilter !== "ALL" && t.type !== typeFilter) return false;
        if (query && !t.source.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      }),
    [chartData, typeFilter, query],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Revenue Overview"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Revenue Overview" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Category Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {summaryTotal !== null
                ? new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(summaryTotal)
                : "—"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {transactionCount !== null
                ? `${transactionCount} transactions in selected period`
                : "No data"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Provider Commissions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">—</p>
            <p className="text-xs text-muted-foreground mt-1">
              Backend does not yet expose split by commissions; using aggregated revenue.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Subscription Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">—</p>
            <p className="text-xs text-muted-foreground mt-1">
              To be powered by a dedicated subscription revenue report in a later phase.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Retail Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">—</p>
            <p className="text-xs text-muted-foreground mt-1">
              To be powered by product/retail analytics in a later phase.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Detailed Revenue Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredData}
            filterColumnAccessor="source"
            filterPlaceholder="Filter by source..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search by source or description…"
                filters={
                  <div className="flex flex-wrap gap-2">
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-[160px] h-9 text-xs">
                        <SelectValue placeholder="Revenue Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL">All Revenue Types</SelectItem>
                        <SelectItem value="Revenue">Aggregated</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={groupBy}
                      onValueChange={(v) =>
                        setGroupBy(v as "day" | "week" | "month")
                      }
                    >
                      <SelectTrigger className="w-[130px] h-9 text-xs">
                        <SelectValue placeholder="Group by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="day">Day</SelectItem>
                        <SelectItem value="week">Week</SelectItem>
                        <SelectItem value="month">Month</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={platformFilter}
                      onValueChange={setPlatformFilter}
                    >
                      <SelectTrigger className="w-[150px] h-9 text-xs">
                        <SelectValue placeholder="Platform" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All platforms</SelectItem>
                        <SelectItem value="astrology">Astrology</SelectItem>
                        <SelectItem value="vastu">Vastu</SelectItem>
                        <SelectItem value="poojari">Poojari</SelectItem>
                        <SelectItem value="handyman">Handyman</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                }
                actions={
                  <div className="flex items-center gap-2">
                    {loading && (
                      <span className="text-[11px] text-muted-foreground">
                        Loading…
                      </span>
                    )}
                    {error && (
                      <span className="text-[11px] text-red-500">{error}</span>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const header = [
                          "ID",
                          "Date/Period",
                          "Source",
                          "Type",
                          "Description",
                          "Amount",
                          "Status",
                        ];
                        const rows = filteredData.map((t) => [
                          t.id,
                          t.date,
                          t.source,
                          t.type,
                          t.description,
                          t.amount,
                          t.status,
                        ]);
                        const csv = [header, ...rows]
                          .map((r) =>
                            r
                              .map((v) =>
                                `"${String(v).replace(/"/g, '""')}"`,
                              )
                              .join(","),
                          )
                          .join("\n");
                        const blob = new Blob([csv], {
                          type: "text/csv;charset=utf-8;",
                        });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = url;
                        link.setAttribute("download", "revenue-report.csv");
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                      }}
                    >
                      Export Report
                    </Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
