"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { listResources } from "@/lib/api/admin/resources";

type LearningRow = {
  id: string;
  title: string;
  type: string;
  platform: string;
  url: string;
  updated: string;
};

const columns: ColumnDef<LearningRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "type", header: "Type" },
  {
    accessorKey: "url",
    header: "URL",
    cell: ({ row }) => {
      const v = String(row.original.url || "");
      return v ? (
        <a className="text-primary underline" href={v} target="_blank" rel="noreferrer">
          Open
        </a>
      ) : (
        <span className="text-muted-foreground">—</span>
      );
    },
  },
  { accessorKey: "updated", header: "Updated" },
];

export default function LearningManagementPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"courses" | "video" | "myths" | "rightwrong" | "books">("courses");
  const [rows, setRows] = useState<LearningRow[]>([]);
  const [loading, setLoading] = useState(false);
  const { token } = useAuthStore();

  const typeForTab = useMemo(() => {
    // Backend supports generic "resources" type; these are best-effort mappings.
    switch (tab) {
      case "courses":
        return "course";
      case "video":
        return "video";
      case "myths":
        return "myths_facts";
      case "rightwrong":
        return "right_wrong";
      case "books":
        return "book";
    }
  }, [tab]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listResources(token, { type: typeForTab, limit: 100 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; resources?: any[] };
        const list = d.items ?? d.resources ?? [];
        setRows(
          list.map((r: any) => ({
            id: r.id ?? r.resourceId ?? "",
            title: r.title ?? r.name ?? "—",
            type: r.type ?? typeForTab ?? "—",
            platform: r.platform ?? "—",
            url: r.url ?? "—",
            updated: r.updatedAt
              ? new Date(r.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
              : "—",
          })),
        );
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, typeForTab]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Learning" },
        ]}
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="video">Video Lessons</TabsTrigger>
          <TabsTrigger value="myths">Myths & Facts</TabsTrigger>
          <TabsTrigger value="rightwrong">Right & Wrong</TabsTrigger>
          <TabsTrigger value="books">Online Books</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Content</CardTitle>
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
                queryPlaceholder="Search by title, platform…"
                actions={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (rows.length === 0) {
                        toast.info("Nothing to export.");
                        return;
                      }
                      const csv =
                        "id,title,type,platform,url,updated\n" +
                        rows
                          .map((r) => `${r.id},${r.title},${r.type},${r.platform},${r.url},${r.updated}`)
                          .join("\n");
                      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `learning-${tab}.csv`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    Export CSV
                  </Button>
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
