"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { createCampaign, listCampaigns, updateCampaign } from "@/lib/api/admin/autoMailer";
import { listMailingLists } from "@/lib/api/admin/mailingLists";

export default function AutoMailerPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState<"campaigns" | "templates" | "scheduled" | "history" | "analytics">("campaigns");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<
    Array<{
      id: string;
      name: string;
      subject: string;
      status: string;
      created: string;
      sentAt: string;
      onEdit?: () => void;
      onSetStatus?: (s: string) => void;
    }>
  >([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "edit">("create");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [listOptions, setListOptions] = useState<Array<{ id: string; name: string }>>([]);
  const [form, setForm] = useState({
    name: "",
    subject: "",
    body: "",
    listId: "",
  });

  const columns: ColumnDef<(typeof rows)[number]>[] = useMemo(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "name", header: "Campaign" },
      { accessorKey: "subject", header: "Subject" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "created", header: "Created" },
      { accessorKey: "sentAt", header: "Sent" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <div className="flex flex-wrap gap-1">
              <Button size="sm" variant="outline" onClick={() => r.onEdit?.()}>
                Edit
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("draft")}>
                Draft
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("active")}>
                Activate
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("archived")}>
                Archive
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [cRes, lRes] = await Promise.all([
        listCampaigns(token, { limit: 100 }),
        listMailingLists(token, { limit: 200 }),
      ]);

      if (lRes.success && lRes.data) {
        const d = lRes.data as { items?: any[]; lists?: any[] };
        const list = d.items ?? d.lists ?? [];
        setListOptions(list.map((x: any) => ({ id: x.id, name: x.name ?? x.title ?? x.id })));
      }

      if (cRes.success && cRes.data) {
        const d = cRes.data as { items?: any[]; campaigns?: any[] };
        const list = d.items ?? d.campaigns ?? [];
        setRows(
          list.map((c: any) => {
            const id = c.id ?? c.campaignId ?? "";
            return {
              id,
              name: c.name ?? "—",
              subject: c.subject ?? "—",
              status: c.status ?? "draft",
              created: c.createdAt ? new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              sentAt: c.sentAt ? new Date(c.sentAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              onEdit: () => handleOpenEdit(c),
              onSetStatus: (s) => handleSetStatus(id, s),
            };
          }),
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
  }, [token]);

  const handleOpenCreate = () => {
    setDrawerMode("create");
    setEditingId(null);
    setForm({ name: "", subject: "", body: "", listId: "" });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (c: any) => {
    setDrawerMode("edit");
    setEditingId(c.id ?? c.campaignId ?? null);
    setForm({
      name: c.name ?? "",
      subject: c.subject ?? "",
      body: c.body ?? "",
      listId: "",
    });
    setDrawerOpen(true);
  };

  const handleSetStatus = async (id: string, status: string) => {
    if (!token) return;
    const res = await updateCampaign(token, id, { status });
    if (res.success) {
      toast.success("Updated.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed.");
    }
  };

  const handleSave = async () => {
    if (!token) return;
    if (!form.name.trim()) {
      toast.error("Campaign name is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        subject: form.subject.trim() || undefined,
        body: form.body || undefined,
        listIds: form.listId ? [form.listId] : undefined,
      };
      const res =
        drawerMode === "create"
          ? await createCampaign(token, payload)
          : editingId
            ? await updateCampaign(token, editingId, payload)
            : null;

      if (res && res.success) {
        toast.success(drawerMode === "create" ? "Campaign created." : "Campaign updated.");
        setDrawerOpen(false);
        load();
      } else {
        toast.error((res as any)?.error?.message ?? "Failed to save.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Auto-Mailer System"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Auto-Mailer System" },
        ]}
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <CardTitle className="text-sm font-semibold">Campaigns</CardTitle>
          <Button size="sm" className="text-xs" onClick={handleOpenCreate}>
            + Create Campaign
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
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
                queryPlaceholder="Search campaigns…"
                actions={
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={load}>
                      Refresh
                    </Button>
                    <Button size="sm" onClick={handleOpenCreate}>
                      + Create Campaign
                    </Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={drawerMode === "create" ? "Create Campaign" : "Edit Campaign"}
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
        <div className="space-y-3 text-xs">
          <div className="space-y-1.5">
            <Label>Campaign Name</Label>
            <Input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="h-8 text-xs" />
          </div>
          <div className="space-y-1.5">
            <Label>Subject</Label>
            <Input value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} className="h-8 text-xs" />
          </div>
          <div className="space-y-1.5">
            <Label>Audience (Mailing List)</Label>
            <Select value={form.listId} onValueChange={(v) => setForm((p) => ({ ...p, listId: v }))}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="Select Mailing List" />
              </SelectTrigger>
              <SelectContent>
                {listOptions.map((l) => (
                  <SelectItem key={l.id} value={l.id}>
                    {l.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Body</Label>
            <Textarea value={form.body} onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))} className="min-h-[220px] text-xs" />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}

