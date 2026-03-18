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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/auth";
import {
  addMailingListSubscriber,
  createMailingList,
  listMailingLists,
  listMailingListSubscribers,
  removeMailingListSubscriber,
} from "@/lib/api/admin/mailingLists";

export default function MailingListPage() {
  const { token } = useAuthStore();
  const [loadingLists, setLoadingLists] = useState(false);
  const [lists, setLists] = useState<Array<{ id: string; name: string; subscriberCount: number; created: string }>>([]);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);

  const [loadingSubs, setLoadingSubs] = useState(false);
  const [subsQuery, setSubsQuery] = useState("");
  const [subscribers, setSubscribers] = useState<Array<{ id: string; email: string; status: string; subscribedAt: string; onRemove?: () => void }>>([]);

  const [listQuery, setListQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create_list" | "add_subscriber">("create_list");
  const [saving, setSaving] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newSubscriberEmail, setNewSubscriberEmail] = useState("");

  const listColumns: ColumnDef<(typeof lists)[number]>[] = useMemo(
    () => [
      { accessorKey: "name", header: "List Name" },
      { accessorKey: "subscriberCount", header: "Subscribers" },
      { accessorKey: "created", header: "Created" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <div className="flex gap-1">
              <Button size="sm" variant="outline" onClick={() => setSelectedListId(r.id)}>
                View
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const subscriberColumns: ColumnDef<(typeof subscribers)[number]>[] = useMemo(
    () => [
      { accessorKey: "email", header: "Email" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "subscribedAt", header: "Subscribed" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <Button size="sm" variant="outline" onClick={() => r.onRemove?.()}>
              Remove
            </Button>
          );
        },
      },
    ],
    [],
  );

  const loadLists = async () => {
    if (!token) return;
    setLoadingLists(true);
    try {
      const res = await listMailingLists(token, { limit: 200 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; lists?: any[] };
        const list = d.items ?? d.lists ?? [];
        const mapped = list.map((l: any) => ({
          id: l.id,
          name: l.name ?? l.title ?? "—",
          subscriberCount: l.subscriberCount ?? 0,
          created: l.createdAt ? new Date(l.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
        }));
        setLists(mapped);
        if (!selectedListId && mapped[0]?.id) setSelectedListId(mapped[0].id);
      } else {
        setLists([]);
      }
    } finally {
      setLoadingLists(false);
    }
  };

  const loadSubscribers = async (listId: string) => {
    if (!token) return;
    setLoadingSubs(true);
    try {
      const res = await listMailingListSubscribers(token, listId, { limit: 200 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[] };
        const list = d.items ?? [];
        setSubscribers(
          list.map((s: any) => ({
            id: s.id ?? "",
            email: s.email ?? "—",
            status: s.status ?? "active",
            subscribedAt: s.subscribedAt ? new Date(s.subscribedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
            onRemove: () => handleRemoveSubscriber(listId, s.id),
          })),
        );
      } else {
        setSubscribers([]);
      }
    } finally {
      setLoadingSubs(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    loadLists();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (!token || !selectedListId) return;
    loadSubscribers(selectedListId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, selectedListId]);

  const handleOpenCreateList = () => {
    setDrawerMode("create_list");
    setNewListName("");
    setDrawerOpen(true);
  };

  const handleOpenAddSubscriber = () => {
    if (!selectedListId) {
      toast.error("Select a list first.");
      return;
    }
    setDrawerMode("add_subscriber");
    setNewSubscriberEmail("");
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    if (!token) return;
    setSaving(true);
    try {
      if (drawerMode === "create_list") {
        if (!newListName.trim()) {
          toast.error("List name is required.");
          return;
        }
        const res = await createMailingList(token, { name: newListName.trim() });
        if (res.success) {
          toast.success("List created.");
          setDrawerOpen(false);
          await loadLists();
        } else {
          toast.error((res as any).error?.message ?? "Failed to create list.");
        }
      } else {
        if (!selectedListId) return;
        const email = newSubscriberEmail.trim();
        if (!email) {
          toast.error("Email is required.");
          return;
        }
        const res = await addMailingListSubscriber(token, selectedListId, { email });
        if (res.success) {
          toast.success("Subscriber added.");
          setDrawerOpen(false);
          await loadSubscribers(selectedListId);
          await loadLists();
        } else {
          toast.error((res as any).error?.message ?? "Failed to add subscriber.");
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveSubscriber = async (listId: string, subscriberId: string) => {
    if (!token) return;
    const res = await removeMailingListSubscriber(token, listId, subscriberId);
    if (res.success) {
      toast.success("Removed.");
      loadSubscribers(listId);
      loadLists();
    } else {
      toast.error((res as any).error?.message ?? "Failed to remove.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mailing Lists"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Mailing Lists" },
        ]}
        primaryActionLabel="+ Create New List"
        onPrimaryAction={handleOpenCreateList}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Mailing Lists</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingLists && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={listColumns}
            data={lists}
            filterColumnAccessor="name"
            filterPlaceholder="Filter lists..."
            filterValue={listQuery}
            onFilterValueChange={setListQuery}
            toolbar={
              <ListToolbar
                query={listQuery}
                onQueryChange={setListQuery}
                queryPlaceholder="Search lists…"
                actions={
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={loadLists}>
                      Refresh
                    </Button>
                    <Button size="sm" onClick={handleOpenCreateList}>
                      + Create New List
                    </Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            List Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-muted-foreground">
              {selectedListId ? `Selected list: ${selectedListId}` : "Select a list to view subscribers."}
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => selectedListId && loadSubscribers(selectedListId)} disabled={!selectedListId}>
                Refresh Subscribers
              </Button>
              <Button size="sm" onClick={handleOpenAddSubscriber} disabled={!selectedListId}>
                + Add Subscriber
              </Button>
            </div>
          </div>

          {loadingSubs && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={subscriberColumns}
            data={subscribers}
            filterColumnAccessor="email"
            filterPlaceholder="Filter subscribers..."
            filterValue={subsQuery}
            onFilterValueChange={setSubsQuery}
            toolbar={
              <ListToolbar
                query={subsQuery}
                onQueryChange={setSubsQuery}
                queryPlaceholder="Search subscribers…"
                actions={
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (subscribers.length === 0) {
                        toast.info("Nothing to export.");
                        return;
                      }
                      const csv =
                        "email,status,subscribedAt\n" +
                        subscribers.map((s) => `${s.email},${s.status},${s.subscribedAt}`).join("\n");
                      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `mailing-list-${selectedListId ?? "list"}.csv`;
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

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={drawerMode === "create_list" ? "Create Mailing List" : "Add Subscriber"}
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
        {drawerMode === "create_list" ? (
          <div className="space-y-2 text-xs">
            <Label>List Name</Label>
            <Input value={newListName} onChange={(e) => setNewListName(e.target.value)} />
          </div>
        ) : (
          <div className="space-y-2 text-xs">
            <Label>Email</Label>
            <Input value={newSubscriberEmail} onChange={(e) => setNewSubscriberEmail(e.target.value)} placeholder="name@example.com" />
          </div>
        )}
      </SlideDrawer>
    </div>
  );
}

