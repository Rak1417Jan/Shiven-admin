"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { listContributions, updateContribution } from "@/lib/api/admin/contributions";

type ContributionRow = {
  id: string;
  subscriber: string;
  platform: string;
  contentType: string;
  title: string;
  submitted: string;
  status: string;
  onApprove?: () => void;
  onSuggest?: () => void;
  onReject?: () => void;
};

const columns: ColumnDef<ContributionRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "subscriber", header: "Subscriber" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "contentType", header: "Type" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "submitted", header: "Submitted" },
  { accessorKey: "status", header: "Status" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const r = row.original;
      return (
        <div className="flex gap-1">
          <Button size="sm" onClick={() => r.onApprove?.()}>Approve</Button>
          <Button size="sm" variant="outline" onClick={() => r.onSuggest?.()}>Suggest</Button>
          <Button size="sm" variant="outline" onClick={() => r.onReject?.()}>Reject</Button>
        </div>
      );
    },
  },
];

export default function ContributionsPage() {
  const { token } = useAuthStore();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<ContributionRow[]>([]);
  const [loading, setLoading] = useState(false);

  const kpis = useMemo(() => {
    const total = rows.length;
    const pending = rows.filter((r) => String(r.status).toLowerCase() === "pending").length;
    const bySubscriber = new Map<string, number>();
    for (const r of rows) {
      const key = r.subscriber || "—";
      bySubscriber.set(key, (bySubscriber.get(key) ?? 0) + 1);
    }
    const top = [...bySubscriber.entries()].sort((a, b) => b[1] - a[1])[0];
    return {
      total,
      pending,
      topContributorLabel: top ? `${top[0]} (${top[1]})` : "—",
    };
  }, [rows]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    const res = await listContributions(token, { limit: 100 });
    if (res.success && res.data) {
      const d = res.data as { items?: any[]; contributions?: any[] };
      const list = d.items ?? d.contributions ?? [];
      setRows(
        list.map((c: any) => ({
          id: c.id ?? c.contributionId ?? "",
          subscriber: c.userId ?? "—",
          platform: c.platform ?? c.category ?? "—",
          contentType: c.type ?? c.contentType ?? "—",
          title: c.title ?? "—",
          submitted: c.createdAt ? new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          status: c.status ?? "Pending",
          onApprove: () => handleStatus(c.id ?? c.contributionId, "approved"),
          onSuggest: () => toast.info("Suggest revisions (optional API)."),
          onReject: () => handleStatus(c.id ?? c.contributionId, "rejected"),
        })),
      );
    } else {
      setRows([]);
    }
    setLoading(false);
  };

  const handleStatus = async (id: string, status: string) => {
    if (!token) return;
    const res = await updateContribution(token, id, { status });
    if (res.success) {
      toast.success(status === "approved" ? "Approved." : "Rejected.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  useEffect(() => {
    if (token) load();
  }, [token]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contributions"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Contributions" },
        ]}
      />
      
      <section className="grid gap-4 md:grid-cols-3 text-xs">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Total Contributions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Top Contributor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.topContributorLabel}</div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Contribution Ledger & Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="subscriber"
            filterPlaceholder="Filter by subscriber..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search by subscriber or title…"
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
