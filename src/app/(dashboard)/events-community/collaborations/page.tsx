"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { listCollaborations, updateCollaboration } from "@/lib/api/admin/collaborations";

type CollaborationRow = {
  id: string;
  title: string;
  participants: string;
  status: string;
  created: string;
  onSetStatus?: (next: string) => void;
};

const columns: ColumnDef<CollaborationRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "title", header: "Collaboration" },
  { accessorKey: "participants", header: "Participants" },
  { accessorKey: "created", header: "Created" },
  { accessorKey: "status", header: "Status" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const r = row.original;
      return (
        <div className="flex flex-wrap gap-1">
          <Button size="sm" onClick={() => r.onSetStatus?.("active")}>
            Activate
          </Button>
          <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("paused")}>
            Pause
          </Button>
          <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("archived")}>
            Archive
          </Button>
        </div>
      );
    },
  },
];

export default function CollaborationsPage() {
  const { token } = useAuthStore();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<CollaborationRow[]>([]);
  const [loading, setLoading] = useState(false);

  const kpis = useMemo(() => {
    const total = rows.length;
    const byStatus = new Map<string, number>();
    for (const r of rows) {
      const s = String(r.status || "unknown").toLowerCase();
      byStatus.set(s, (byStatus.get(s) ?? 0) + 1);
    }
    return {
      total,
      active: byStatus.get("active") ?? 0,
      pending: byStatus.get("pending") ?? 0,
    };
  }, [rows]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listCollaborations(token, { limit: 100 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; collaborations?: any[] };
        const list = d.items ?? d.collaborations ?? [];
        setRows(
          list.map((c: any) => ({
            id: c.id ?? c.collaborationId ?? "",
            title: c.title ?? c.name ?? "—",
            participants: Array.isArray(c.participants) ? c.participants.join(", ") : c.participants ?? "—",
            status: c.status ?? "pending",
            created: c.createdAt ? new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
            onSetStatus: (next) => handleStatus(c.id ?? c.collaborationId, next),
          })),
        );
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id: string, status: string) => {
    if (!token) return;
    const res = await updateCollaboration(token, id, { status });
    if (res.success) {
      toast.success("Updated.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  useEffect(() => {
    if (token) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Collaborations Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Collaborations" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-3 text-xs">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">{kpis.pending}</div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Active Collaborations</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="title"
            filterPlaceholder="Filter by title..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search by title or participant…"
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
