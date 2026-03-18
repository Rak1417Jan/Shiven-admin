"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/store/auth";
import { listUpdates } from "@/lib/api/admin/updates";
import { listClientVersions } from "@/lib/api/admin/clientVersions";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function UpdatesPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState<"updates" | "pending" | "clients">("updates");
  const [updatesQuery, setUpdatesQuery] = useState("");
  const [clientQuery, setClientQuery] = useState("");
  const [refreshNonce, setRefreshNonce] = useState(0);
  const [updatesLoading, setUpdatesLoading] = useState(false);
  const [clientsLoading, setClientsLoading] = useState(false);
  const [updatesRows, setUpdatesRows] = useState<Array<{ id: string; platform: string; title: string; version?: string; updatedAt: string }>>([]);
  const [clientsRows, setClientsRows] = useState<Array<{ id: string; platform: string; version: string; releasedAt: string }>>([]);

  useEffect(() => {
    if (!token) return;

    if (tab === "clients") {
      setClientsLoading(true);
      listClientVersions(token)
        .then((res) => {
          if (res.success && res.data) {
            const d = res.data as any;
            const list = d.items ?? d.versions ?? [];
            setClientsRows(
              list.map((c: any) => ({
                id: String(c.id ?? ""),
                platform: String(c.platform ?? "—"),
                version: String(c.version ?? "—"),
                releasedAt: c.releasedAt
                  ? new Date(c.releasedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                  : "—",
              })),
            );
          } else {
            setClientsRows([]);
          }
        })
        .catch(() => setClientsRows([]))
        .finally(() => setClientsLoading(false));
      return;
    }

    setUpdatesLoading(true);
    const platform = tab === "pending" ? "pending" : undefined;
    listUpdates(token, { limit: 100, platform } as any)
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data as { items?: any[]; updates?: any[] };
          const list = d.items ?? d.updates ?? [];
          setUpdatesRows(
            list.map((u: any) => ({
              id: String(u.id ?? u.updateId ?? ""),
              platform: String(u.platform ?? "—"),
              title: String(u.title ?? "—"),
              version: u.version ? String(u.version) : undefined,
              updatedAt: u.publishedAt || u.createdAt
                ? new Date(u.publishedAt || u.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                : "—",
            })),
          );
        } else {
          setUpdatesRows([]);
        }
      })
      .catch(() => setUpdatesRows([]))
      .finally(() => setUpdatesLoading(false));
  }, [token, tab, refreshNonce]);

  const updatesColumns: ColumnDef<(typeof updatesRows)[number]>[] = useMemo(
    () => [
      { accessorKey: "id", header: "Update ID" },
      { accessorKey: "platform", header: "Type" },
      { accessorKey: "title", header: "Item" },
      {
        accessorKey: "updatedAt",
        header: "Date",
      },
    ],
    [],
  );

  const clientColumns: ColumnDef<(typeof clientsRows)[number]>[] = useMemo(
    () => [
      { accessorKey: "platform", header: "Platform" },
      { accessorKey: "version", header: "Client Version" },
      { accessorKey: "releasedAt", header: "Released" },
      {
        id: "actions",
        header: "Status",
        cell: () => <StatusBadge status="—" />,
      },
    ],
    [],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Updates & Reviews Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Update - Review, Clients List" },
        ]}
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)}>
        <TabsList className="mb-4 grid w-full grid-cols-3 text-[11px]">
          <TabsTrigger value="updates">Recent Updates</TabsTrigger>
          <TabsTrigger value="pending">Pending Reviews</TabsTrigger>
          <TabsTrigger value="clients">Clients List Updates</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            {tab === "clients" ? "Client Versions" : tab === "pending" ? "Pending Reviews Log" : "Recent Updates Log"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {tab === "clients" ? (
            <div>
              {clientsLoading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
              <DataTable
                columns={clientColumns}
                data={clientsRows}
                filterColumnAccessor="platform"
                filterPlaceholder="Filter by platform..."
                filterValue={clientQuery}
                onFilterValueChange={setClientQuery}
                toolbar={
                  <ListToolbar
                    query={clientQuery}
                    onQueryChange={setClientQuery}
                    queryPlaceholder="Search platforms…"
                    actions={
                      <Button size="sm" variant="outline" onClick={() => setRefreshNonce((n) => n + 1)}>
                        Refresh
                      </Button>
                    }
                  />
                }
              />
            </div>
          ) : (
            <div>
              {updatesLoading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
              <DataTable
                columns={updatesColumns}
                data={updatesRows}
                filterColumnAccessor="title"
                filterPlaceholder="Filter by title..."
                filterValue={updatesQuery}
                onFilterValueChange={setUpdatesQuery}
                toolbar={
                  <ListToolbar
                    query={updatesQuery}
                    onQueryChange={setUpdatesQuery}
                    queryPlaceholder="Search updates…"
                    actions={
                      <Button size="sm" variant="outline" onClick={() => setRefreshNonce((n) => n + 1)}>
                        Refresh
                      </Button>
                    }
                  />
                }
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
