"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createContact, listContacts, listContactSegments, updateContact } from "@/lib/api/admin/contacts";

type ContactRow = {
  id: string;
  name: string;
  type: string;
  platform: string;
  phone: string;
  email: string;
  lastContact: string;
  status: string;
  onView?: () => void;
  onMessage?: () => void;
};

const columns: ColumnDef<ContactRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "phone", header: "Phone" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "lastContact", header: "Last Contact" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const r = row.original;
      return (
        <div className="flex gap-1">
          <Button size="sm" variant="outline" onClick={() => r.onView?.()}>
            View
          </Button>
          <Button size="sm" variant="outline" onClick={() => r.onMessage?.()}>
            Message
          </Button>
        </div>
      );
    },
  },
];

export default function ContactManagementPage() {
  const { token } = useAuthStore();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<ContactRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [segments, setSegments] = useState<Array<{ id: string; name: string }>>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "edit">("create");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    segment: "",
    tags: "",
  });

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        listContacts(token, { limit: 100 }),
        listContactSegments(token),
      ]);

      if (sRes.success && sRes.data) {
        const segs = (sRes.data as any).segments ?? [];
        setSegments(segs.map((s: any) => ({ id: s.id, name: s.name })));
      }

      if (cRes.success && cRes.data) {
        const d = cRes.data as { items?: any[]; contacts?: any[] };
        const list = d.items ?? d.contacts ?? [];
        setRows(
          list.map((c: any) => {
            const id = c.id ?? c.contactId ?? "";
            const name = c.name ?? "—";
            const email = c.email ?? "—";
            const phone = c.phone ?? "—";
            return {
              id,
              name,
              type: c.segment ?? "Contact",
              platform: c.platform ?? "All",
              phone: phone !== "—" ? String(phone) : "—",
              email: email !== "—" ? String(email) : "—",
              lastContact: c.lastContact ?? "—",
              status: c.status ?? "Active",
              onView: () => handleOpenEdit(c),
              onMessage: () => toast.info("Messaging requires backend support (SMS/Email/Push)."),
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
    setForm({ name: "", email: "", phone: "", segment: "", tags: "" });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (c: any) => {
    setDrawerMode("edit");
    setEditingId(c.id ?? c.contactId ?? null);
    setForm({
      name: c.name ?? "",
      email: c.email ?? "",
      phone: c.phone ? String(c.phone) : "",
      segment: c.segment ?? "",
      tags: Array.isArray(c.tags) ? c.tags.join(", ") : "",
    });
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    if (!token) return;
    if (!form.name.trim() && !form.email.trim() && !form.phone.trim()) {
      toast.error("Provide at least one of: name, email, phone.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim() || undefined,
        email: form.email.trim() || undefined,
        phone: form.phone.trim() || undefined,
        segment: form.segment || undefined,
        tags: form.tags
          ? form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : undefined,
      };
      const res =
        drawerMode === "create"
          ? await createContact(token, payload)
          : editingId
            ? await updateContact(token, editingId, payload)
            : null;
      if (res && res.success) {
        toast.success(drawerMode === "create" ? "Contact created." : "Contact updated.");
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
        title="Contact Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Contact Management" },
        ]}
        primaryActionLabel="+ Add Contact"
        onPrimaryAction={handleOpenCreate}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">All Contacts</CardTitle>
        </CardHeader>
        <CardContent>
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
                queryPlaceholder="Search contacts by name…"
                actions={
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => toast.info("CSV import requires backend support.")}>
                      Upload CSV
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => toast.info("Google Contacts integration requires backend support.")}>
                      Connect Google Contacts
                    </Button>
                    <Button size="sm" onClick={handleOpenCreate}>
                      Manual Entry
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
        title={drawerMode === "create" ? "Create Contact" : "Edit Contact"}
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
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Segment</Label>
            <Select value={form.segment} onValueChange={(v) => setForm((p) => ({ ...p, segment: v }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select segment" />
              </SelectTrigger>
              <SelectContent>
                {segments.map((s) => (
                  <SelectItem key={s.id} value={s.name}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Tags (comma separated)</Label>
            <Input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
