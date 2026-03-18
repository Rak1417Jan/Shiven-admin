"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createEvent, listEventRegistrations, listEvents, updateEvent } from "@/lib/api/admin/events";

export default function EventsPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState<"upcoming" | "past" | "webinars" | "workshops" | "jobfairs">("upcoming");
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<
    Array<{
      id: string;
      title: string;
      startDate: string;
      endDate: string;
      status: string;
      maxRegistrations?: number;
      registrationsLabel: string;
      onEdit?: () => void;
      onViewRegistrations?: () => void;
    }>
  >([]);
  const [loading, setLoading] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "edit">("create");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    maxRegistrations: "",
    status: "draft",
  });

  const columns: ColumnDef<(typeof rows)[number]>[] = useMemo(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "title", header: "Event Name" },
      { accessorKey: "startDate", header: "Start" },
      { accessorKey: "endDate", header: "End" },
      { accessorKey: "registrationsLabel", header: "Registrations" },
      { accessorKey: "status", header: "Status" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <div className="flex gap-1">
              <Button size="sm" variant="outline" onClick={() => r.onViewRegistrations?.()}>
                Registrations
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onEdit?.()}>
                Edit
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const statusParam = useMemo(() => {
    // Best-effort mapping: backend supports status filter; tabs are UI-level.
    switch (tab) {
      case "upcoming":
        return "upcoming";
      case "past":
        return "past";
      case "webinars":
        return "webinar";
      case "workshops":
        return "workshop";
      case "jobfairs":
        return "job_fair";
    }
  }, [tab]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listEvents(token, { limit: 100, status: statusParam });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; events?: any[] };
        const list = d.items ?? d.events ?? [];

        setRows(
          list.map((e: any) => {
            const id = e.id ?? e.eventId ?? "";
            const start = e.startDate ? new Date(e.startDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—";
            const end = e.endDate ? new Date(e.endDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—";
            const max = typeof e.maxRegistrations === "number" ? e.maxRegistrations : undefined;
            return {
              id,
              title: e.title ?? "—",
              startDate: start,
              endDate: end,
              status: e.status ?? "draft",
              maxRegistrations: max,
              registrationsLabel: max ? `—/${max}` : "—",
              onEdit: () => handleOpenEdit(e),
              onViewRegistrations: () => handleViewRegistrations(id),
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
  }, [token, statusParam]);

  const handleOpenCreate = () => {
    setDrawerMode("create");
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      maxRegistrations: "",
      status: "draft",
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (event: any) => {
    setDrawerMode("edit");
    setEditingId(event.id ?? event.eventId ?? null);
    setForm({
      title: event.title ?? "",
      description: event.description ?? "",
      startDate: event.startDate ? String(event.startDate).slice(0, 10) : "",
      endDate: event.endDate ? String(event.endDate).slice(0, 10) : "",
      maxRegistrations: event.maxRegistrations ? String(event.maxRegistrations) : "",
      status: event.status ?? "draft",
    });
    setDrawerOpen(true);
  };

  const handleViewRegistrations = async (eventId: string) => {
    if (!token) return;
    const res = await listEventRegistrations(token, eventId, { page: 1, limit: 1 });
    const total = (res.success && res.data) ? (res.data as any)?.pagination?.total : undefined;
    if (res.success) {
      toast.success(`Registrations loaded.` + (typeof total === "number" ? ` Total: ${total}` : ""));
    } else {
      toast.error(res.error.message || "Failed to load registrations.");
    }
  };

  const handleSave = async () => {
    if (!token) return;
    if (!form.title.trim()) {
      toast.error("Event title is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined,
        maxRegistrations: form.maxRegistrations ? Number(form.maxRegistrations) : undefined,
      };
      const res =
        drawerMode === "create"
          ? await createEvent(token, payload)
          : editingId
            ? await updateEvent(token, editingId, { ...payload, status: form.status })
            : null;

      if (res && res.success) {
        toast.success(drawerMode === "create" ? "Event created." : "Event updated.");
        setDrawerOpen(false);
        load();
      } else if (res && !res.success) {
        toast.error(res.error.message || "Failed to save.");
      } else {
        toast.error("Failed to save.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Events & Activities Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Events & Activities" },
        ]}
        primaryActionLabel="+ Create Event"
        onPrimaryAction={handleOpenCreate}
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="webinars">Webinars</TabsTrigger>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
          <TabsTrigger value="jobfairs">Job Fairs</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Events</CardTitle>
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
                queryPlaceholder="Search events…"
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
        title={drawerMode === "create" ? "Create Event" : "Edit Event"}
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
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Input value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Start Date</Label>
              <Input type="date" value={form.startDate} onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>End Date</Label>
              <Input type="date" value={form.endDate} onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Max Registrations</Label>
            <Input
              inputMode="numeric"
              value={form.maxRegistrations}
              onChange={(e) => setForm((p) => ({ ...p, maxRegistrations: e.target.value }))}
            />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
