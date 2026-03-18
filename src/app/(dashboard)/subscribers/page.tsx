"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import {
  listSubscribers,
  getSubscriber,
  suspendSubscriber,
  verifySubscriber,
} from "@/lib/api/admin/subscribers";
import type { Platform } from "@/types/backend";
import { updateUserStatus } from "@/lib/api/admin/users";
import { toast } from "sonner";

interface SubscriberRow {
  subscriberId: string;
  name: string;
  platform: Platform;
  plan: string;
  status: string;
  verification: string;
  revenue: number;
  lastActive: string;
  onSuspend?: () => void;
  onActivate?: () => void;
}

interface QueueRow {
  subscriberId: string;
  name: string;
  platform: Platform;
  submitted: string;
  priority: string;
  onVerify?: () => void;
  onReject?: () => void;
}

const subscriberColumns: ColumnDef<SubscriberRow>[] = [
  { accessorKey: "subscriberId", header: "ID" },
  { accessorKey: "name", header: "Subscriber" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "plan", header: "Plan" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    accessorKey: "verification",
    header: "Verification",
    cell: ({ row }) => <StatusBadge status={row.getValue("verification")} />,
  },
  {
    accessorKey: "revenue",
    header: () => <div className="text-right">Revenue (MTD)</div>,
    cell: ({ row }) => {
      const revenue = row.getValue<number>("revenue") ?? 0;
      const formatted = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(revenue);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  { accessorKey: "lastActive", header: "Last Active" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const subscriber = row.original;
      return (
        <div className="flex flex-wrap gap-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              navigator.clipboard.writeText(subscriber.subscriberId);
              toast.success("Subscriber ID copied");
            }}
          >
            Manage
          </Button>
          <Button size="sm" variant="outline" onClick={subscriber.onSuspend}>
            Suspend
          </Button>
          {subscriber.status === "suspended" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => subscriber.onActivate?.()}
            >
              Activate
            </Button>
          )}
        </div>
      );
    },
  },
];

const queueColumns: ColumnDef<QueueRow>[] = [
  { accessorKey: "name", header: "Subscriber" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "submitted", header: "Submitted" },
  { accessorKey: "priority", header: "Priority" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex flex-wrap gap-1">
          <Button size="sm" onClick={item.onVerify}>
            Verify
          </Button>
          <Button size="sm" variant="outline" disabled>
            Request More
          </Button>
          <Button size="sm" variant="outline" onClick={item.onReject}>
            Reject
          </Button>
        </div>
      );
    },
  },
];

export default function SubscribersPage() {
  const [subQuery, setSubQuery] = useState("");
  const [queueQuery, setQueueQuery] = useState("");
  const [tab, setTab] = useState("all");
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [queue, setQueue] = useState<QueueRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchSubscribers = async () => {
      if (!token) return;
      setLoading(true);
      const res = await listSubscribers(token, { page: 1, limit: 50 });
      if (res.success && res.data) {
        const data: any = (res as any).data;
        const baseRows: Omit<SubscriberRow, "onSuspend">[] = (data.items || data.subscribers || []).map(
          (s: any) => ({
            subscriberId: s.subscriberId,
            name: s.businessProfile?.businessName || s.subscriberId,
            platform: s.platform,
            plan: s.subscription?.planName ?? "-",
            status: s.subscription?.status ?? "active",
            verification: s.verification?.status ?? "pending",
            revenue: s.stats?.revenueMtd ?? 0,
            lastActive: s.stats?.lastActiveAt ?? "-",
          }),
        );
        const withActions: SubscriberRow[] = baseRows.map((row) => ({
          ...row,
          onSuspend: async () => {
            if (!token) return;
            const resSuspend = await suspendSubscriber(token, row.subscriberId, {
              reason: "Suspended from admin panel",
              duration: "indefinite",
              notifySubscriber: true,
            });
            if (resSuspend.success) {
              toast.success("Subscriber suspended");
              setSubscribers((prev) =>
                prev.map((r) =>
                  r.subscriberId === row.subscriberId
                    ? { ...r, status: "suspended" }
                    : r,
                ),
              );
            } else {
              toast.error(
                resSuspend.error?.message || "Failed to suspend subscriber",
              );
            }
          },
          onActivate: async () => {
            if (!token) return;
            const detailRes = await getSubscriber(token, row.subscriberId);
            if (!detailRes.success || !detailRes.data) {
              toast.error(
                detailRes.error?.message || "Failed to load subscriber details",
              );
              return;
            }

            const userId =
              (detailRes.data as any)?.user?.userId ??
              (detailRes.data as any)?.userId ??
              null;

            if (!userId) {
              toast.error("Cannot activate: userId not found for subscriber");
              return;
            }

            const resActivate = await updateUserStatus(
              token,
              userId,
              "active",
              "Activated from admin panel",
            );
            if (resActivate.success) {
              toast.success("Subscriber activated");
              setSubscribers((prev) =>
                prev.map((r) =>
                  r.subscriberId === row.subscriberId ? { ...r, status: "active" } : r,
                ),
              );
            } else {
              toast.error(
                resActivate.error?.message || "Failed to activate subscriber",
              );
            }
          },
        }));
        setSubscribers(withActions);

        const pending: QueueRow[] = withActions
          .filter((r) => r.verification === "pending")
          .map((r) => ({
            subscriberId: r.subscriberId,
            name: r.name,
            platform: r.platform,
            submitted: r.lastActive,
            priority: "Medium",
            onVerify: async () => {
              if (!token) return;
              const resVerify = await verifySubscriber(token, r.subscriberId, {
                status: "verified",
                verificationLevel: "standard",
              });
              if (resVerify.success) {
                toast.success("Subscriber verified");
                setSubscribers((prev) =>
                  prev.map((s) =>
                    s.subscriberId === r.subscriberId
                      ? { ...s, verification: "verified" }
                      : s,
                  ),
                );
                setQueue((prev) =>
                  prev.filter((q) => q.subscriberId !== r.subscriberId),
                );
              } else {
                toast.error(
                  resVerify.error?.message || "Failed to verify subscriber",
                );
              }
            },
            onReject: async () => {
              if (!token) return;
              const resReject = await verifySubscriber(token, r.subscriberId, {
                status: "rejected",
                rejectionReason: "Rejected from admin panel",
              });
              if (resReject.success) {
                toast.success("Subscriber rejected");
                setSubscribers((prev) =>
                  prev.map((s) =>
                    s.subscriberId === r.subscriberId
                      ? { ...s, verification: "rejected" }
                      : s,
                  ),
                );
                setQueue((prev) =>
                  prev.filter((q) => q.subscriberId !== r.subscriberId),
                );
              } else {
                toast.error(
                  resReject.error?.message || "Failed to reject subscriber",
                );
              }
            },
          }));
        setQueue(pending);
        setError(null);
      } else if (!res.success) {
        setSubscribers([]);
        setQueue([]);
        setError(res.error?.message || "Failed to load subscribers");
      } else {
        setSubscribers([]);
        setQueue([]);
        setError("Failed to load subscribers");
      }
      setLoading(false);
    };

    fetchSubscribers();
  }, [token]);

  const filteredSubscribers = useMemo(
    () =>
      subscribers.filter((s) => {
        if (tab === "pending" && s.verification !== "pending") return false;
        if (tab === "active" && s.status !== "active") return false;
        if (tab === "suspended" && s.status !== "suspended") return false;
        if (tab === "expired" && s.status !== "expired") return false;
        const q = subQuery.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.subscriberId.toLowerCase().includes(q)
        );
      }),
    [subscribers, tab, subQuery]
  );

  const filteredQueue = useMemo(
    () =>
      queue.filter((q) =>
        q.name.toLowerCase().includes(queueQuery.toLowerCase())
      ),
    [queue, queueQuery]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Management" },
        ]}
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="all">All Subscribers</TabsTrigger>
          <TabsTrigger value="pending">Pending Verification</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="suspended">Suspended</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Subscribers</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={subscriberColumns}
            data={filteredSubscribers}
            filterColumnAccessor="name"
            filterPlaceholder="Filter by name..."
            filterValue={subQuery}
            onFilterValueChange={setSubQuery}
            toolbar={
              <ListToolbar
                query={subQuery}
                onQueryChange={setSubQuery}
                queryPlaceholder="Search subscribers…"
                actions={
                  <div className="flex flex-wrap items-center gap-2">
                    {loading && (
                      <span className="text-[11px] text-muted-foreground">
                        Loading…
                      </span>
                    )}
                    {error && (
                      <span className="text-[11px] text-red-500">{error}</span>
                    )}
                    <Button size="sm" variant="outline">Export Selected</Button>
                    <Button size="sm" variant="outline">Send Bulk Email</Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subscriber Verification Queue</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={queueColumns}
            data={filteredQueue}
            filterColumnAccessor="name"
            filterPlaceholder="Filter queue by name..."
            filterValue={queueQuery}
            onFilterValueChange={setQueueQuery}
            toolbar={
              <ListToolbar
                query={queueQuery}
                onQueryChange={setQueueQuery}
                queryPlaceholder="Search verification queue…"
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

