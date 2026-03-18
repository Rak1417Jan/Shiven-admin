"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { listPanchangEntities } from "@/lib/api/admin/panchang";

type EntityRow = {
  id: string;
  name: string;
  type: string;
  updated: string;
};

const columns: ColumnDef<EntityRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "updated", header: "Updated" },
];

export default function PanchangCRMPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState<"tithi" | "nakshatra" | "yoga" | "karana" | "muhurat">("tithi");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<EntityRow[]>([]);
  const [loading, setLoading] = useState(false);

  const typeForTab = useMemo(() => tab, [tab]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listPanchangEntities(token, { type: typeForTab, limit: 200 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; entities?: any[] };
        const list = d.items ?? d.entities ?? [];
        setRows(
          list.map((e: any) => ({
            id: e.id ?? "",
            name: e.name ?? "—",
            type: e.type ?? typeForTab ?? "—",
            updated: e.updatedAt
              ? new Date(e.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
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
        title="Panchang CRM Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Panchang CRM" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Panchang Entities</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
            <TabsList className="mb-3 grid w-full grid-cols-5 text-[11px]">
              <TabsTrigger value="tithi">Tithi</TabsTrigger>
              <TabsTrigger value="nakshatra">Nakshatra</TabsTrigger>
              <TabsTrigger value="yoga">Yoga</TabsTrigger>
              <TabsTrigger value="karana">Karana</TabsTrigger>
              <TabsTrigger value="muhurat">Muhurat</TabsTrigger>
            </TabsList>
          </Tabs>

          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter by name..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search entities…"
                actions={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      toast.info("Import/Sync actions require backend support.");
                    }}
                  >
                    Import / Sync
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
