"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/auth";
import { getIntegration, listIntegrations, updateIntegration } from "@/lib/api/admin/integrations";

export default function SmsWhatsappPage() {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Array<{ id: string; name: string; type: string; enabled: string; updated: string; onEdit?: () => void }>>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingType, setEditingType] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [enabled, setEnabled] = useState<boolean>(true);
  const [configJson, setConfigJson] = useState<string>("{}");

  const columns: ColumnDef<(typeof rows)[number]>[] = useMemo(
    () => [
      { accessorKey: "name", header: "Integration" },
      { accessorKey: "type", header: "Type" },
      { accessorKey: "enabled", header: "Enabled" },
      { accessorKey: "updated", header: "Updated" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <Button size="sm" variant="outline" onClick={() => row.original.onEdit?.()}>
            Configure
          </Button>
        ),
      },
    ],
    [],
  );

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listIntegrations(token);
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; integrations?: any[] };
        const list = d.items ?? d.integrations ?? [];
        const mapped = (Array.isArray(list) ? list : []).map((i: any) => ({
          id: i.id ?? i.type ?? "",
          name: i.name ?? i.type ?? "—",
          type: i.type ?? "—",
          enabled: i.enabled ? "Yes" : "No",
          updated: i.updatedAt ? new Date(i.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          onEdit: () => handleOpenEdit(String(i.type ?? i.id ?? "")),
        }));
        setRows(mapped);
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleOpenEdit = async (type: string) => {
    if (!token || !type) return;
    setEditingType(type);
    setDrawerOpen(true);
    const res = await getIntegration(token, type);
    if (res.success && res.data) {
      const d = res.data as any;
      setEnabled(!!d.enabled);
      setConfigJson(JSON.stringify(d.config ?? {}, null, 2));
    } else {
      toast.error((res as any).error?.message ?? "Failed to load integration.");
    }
  };

  const handleSave = async () => {
    if (!token || !editingType) return;
    let parsed: any = {};
    try {
      parsed = JSON.parse(configJson || "{}");
    } catch {
      toast.error("Invalid JSON config.");
      return;
    }
    setSaving(true);
    try {
      const res = await updateIntegration(token, editingType, { enabled, config: parsed });
      if (res.success) {
        toast.success("Integration updated.");
        setDrawerOpen(false);
        load();
      } else {
        toast.error((res as any).error?.message ?? "Failed to update integration.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="SMS & WhatsApp Integration"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "SMS / WhatsApp Integration" },
        ]}
      />

      <p className="text-sm text-muted-foreground">Configure messaging integrations (SMS/WhatsApp) used by the platform.</p>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter integrations..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search integrations…"
                actions={
                  <Button size="sm" variant="outline" onClick={load}>
                    Refresh
                  </Button>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingType ? `Configure: ${editingType}` : "Configure Integration"}
        footer={
          <div className="flex w-full gap-2">
            <Button type="button" variant="outline" className="w-1/2" onClick={() => setDrawerOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="w-1/2" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        }
      >
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
            <div className="text-muted-foreground">Enabled</div>
            <Button
              type="button"
              size="sm"
              variant={enabled ? "default" : "outline"}
              onClick={() => setEnabled((v) => !v)}
            >
              {enabled ? "On" : "Off"}
            </Button>
          </div>
          <p className="text-muted-foreground">
            Config is JSON. This will be stored server-side for the integration provider.
          </p>
          <Textarea value={configJson} onChange={(e) => setConfigJson(e.target.value)} className="min-h-[360px] font-mono text-[11px]" />
        </div>
      </SlideDrawer>
    </div>
  );
}
