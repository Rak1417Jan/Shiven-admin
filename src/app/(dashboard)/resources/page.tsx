"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { listResources } from "@/lib/api/admin/resources";

type ResourceRow = {
  id: string;
  title: string;
  platform: string;
  type: string;
  updated: string;
  url?: string;
};

const resourceColumns: ColumnDef<ResourceRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "updated", header: "Updated" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const url = row.original.url;
      return url ? (
        <a className="text-primary underline" href={url} target="_blank" rel="noreferrer">
          Open
        </a>
      ) : (
        <span className="text-muted-foreground">—</span>
      );
    },
  },
];

export default function ResourcesPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState<"blogs" | "articles" | "casestudies" | "gallery" | "posters" | "ctas">("blogs");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<ResourceRow[]>([]);
  const [loading, setLoading] = useState(false);

  const typeForTab = useMemo(() => {
    switch (tab) {
      case "blogs":
        return "blog";
      case "articles":
        return "article";
      case "casestudies":
        return "case_study";
      case "gallery":
        return "gallery";
      case "posters":
        return "poster";
      case "ctas":
        return "cta";
    }
  }, [tab]);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listResources(token, { type: typeForTab, limit: 100 } as any)
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data as { items?: any[]; resources?: any[] };
          const list = d.items ?? d.resources ?? [];
          setRows(
            list.map((r: any) => ({
              id: r.id ?? r.resourceId ?? "",
              title: r.title ?? "—",
              platform: r.platform ?? "—",
              type: r.type ?? typeForTab ?? "—",
              updated: r.updatedAt ? new Date(r.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              url: r.url ? String(r.url) : undefined,
            })),
          );
        } else {
          setRows([]);
        }
      })
      .finally(() => setLoading(false));
  }, [token, typeForTab]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resources Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Resources" },
        ]}
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="mb-4 grid w-full grid-cols-6 text-[11px]">
          <TabsTrigger value="blogs">Blogs</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="casestudies">Case Studies</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="posters">Fotos & Posters</TabsTrigger>
          <TabsTrigger value="ctas">CTAs</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            {tab === "ctas"
              ? "CTAs"
              : tab === "gallery"
                ? "Gallery"
                : tab === "posters"
                  ? "Fotos & Posters"
                  : tab === "casestudies"
                    ? "Case Studies"
                    : tab === "articles"
                      ? "Articles"
                      : "Blogs / Articles"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={resourceColumns}
            data={rows}
            filterColumnAccessor="title"
            filterPlaceholder="Filter by title or author..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search by title, author, platform…"
                actions={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const csv =
                        "id,title,platform,type,updated,url\n" +
                        rows.map((r) => `${r.id},${r.title},${r.platform},${r.type},${r.updated},${r.url ?? ""}`).join("\n");
                      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `resources-${tab}.csv`;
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
