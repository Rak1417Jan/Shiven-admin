"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { listFeedback, updateFeedback } from "@/lib/api/admin/feedback";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";

type Row = { id: string; from: string; type: string; feedback: string; date: string; status: string };

export default function FeedbackPage() {
  const { token } = useAuthStore();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("customer");
  const [query, setQuery] = useState("");

  const columns: ColumnDef<Row>[] = useMemo(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "from", header: "From" },
      { accessorKey: "type", header: "Type" },
      { accessorKey: "feedback", header: "Feedback" },
      { accessorKey: "date", header: "Date" },
      { accessorKey: "status", header: "Status" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) =>
          row.original.status !== "resolved" ? (
            <Button size="sm" variant="outline" onClick={() => handleResolve(row.original.id)}>
              Resolve
            </Button>
          ) : null,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows],
  );

  const load = async () => {
    if (!token) return;
    setLoading(true);
    const res = await listFeedback(token, { status: tab === "customer" ? undefined : undefined, limit: 100 });
    if (res.success && res.data) {
      const d = res.data as { items?: any[]; feedback?: any[] };
      const list = d.items ?? d.feedback ?? [];
      setRows(
        list.map((r: any) => ({
          id: r.id ?? r.feedbackId ?? "",
          from: r.userId ?? "—",
          type: r.type ?? "Customer",
          feedback: r.message ?? r.subject ?? "—",
          date: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          status: r.status ?? "New",
        })),
      );
    } else {
      setRows([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) load();
  }, [token, tab]);

  const handleResolve = async (feedbackId: string) => {
    if (!token) return;
    const res = await updateFeedback(token, feedbackId, { status: "resolved" });
    if (res.success) {
      toast.success("Marked as resolved.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Feedback Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Feedback" },
        ]}
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-4 grid w-full grid-cols-4 text-[11px]">
          <TabsTrigger value="customer">Customer Feedback</TabsTrigger>
          <TabsTrigger value="subscriber">Subscriber Feedback</TabsTrigger>
          <TabsTrigger value="platform">Platform Feedback</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Feedback List</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="feedback"
            filterPlaceholder="Filter feedback..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search feedback…"
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
