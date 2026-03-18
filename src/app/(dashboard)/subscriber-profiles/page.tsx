"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useAuthStore } from "@/store/auth";
import { listSubscribers, getSubscriber, type AdminSubscriberDetail, type AdminSubscriberListItem } from "@/lib/api/admin/subscribers";
import type { Platform } from "@/types/backend";

type SubscriberListRow = {
  id: string;
  name: string;
  platform: string;
  specialization: string;
  status: string;
  verification: string;
  plan: string;
  joined: string;
};

export default function SubscriberProfilesPage() {
  const { token } = useAuthStore();
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [list, setList] = useState<SubscriberListRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<AdminSubscriberDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    const load = async () => {
      setLoading(true);
      const res = await listSubscribers(token, {
        platform: platformFilter === "all" ? undefined : (platformFilter as Platform),
        page: 1,
        limit: 100,
      });
      if (res.success && res.data) {
        const data = res.data as { items?: AdminSubscriberListItem[]; subscribers?: AdminSubscriberListItem[] };
        const raw = data.items ?? data.subscribers ?? [];
        const rows: SubscriberListRow[] = raw.map((s: AdminSubscriberListItem) => ({
          id: s.subscriberId,
          name: s.businessProfile?.businessName ?? s.subscriberId,
          platform: s.platform ?? "—",
          specialization: (s as any).specialization?.name ?? "—",
          status: (s as any).subscription?.status ?? "active",
          verification: s.verification?.status ?? "pending",
          plan: (s as any).subscription?.planName ?? "—",
          joined: s.stats?.lastActiveAt ? new Date(s.stats.lastActiveAt).toLocaleDateString() : "—",
        }));
        setList(rows);
        setError(null);
      } else {
        setList([]);
        setError(!res.success ? (res as any).error?.message ?? "Failed to load" : "Failed to load");
      }
      setLoading(false);
    };
    load();
  }, [token, platformFilter]);

  useEffect(() => {
    if (!token || !selectedId) {
      setDetail(null);
      return;
    }
    setDetailLoading(true);
    getSubscriber(token, selectedId)
      .then((res) => {
        if (res.success && res.data) setDetail(res.data);
        else setDetail(null);
      })
      .finally(() => setDetailLoading(false));
  }, [token, selectedId]);

  const filtered = useMemo(
    () =>
      list.filter((row) => {
        if (statusFilter !== "all" && row.status !== statusFilter) return false;
        const q = searchQuery.toLowerCase();
        return (
          row.name.toLowerCase().includes(q) ||
          row.id.toLowerCase().includes(q) ||
          row.platform.toLowerCase().includes(q)
        );
      }),
    [list, statusFilter, searchQuery],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Profile Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Profile Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Subscribers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
            <select
              className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
            >
              <option value="all">All Platforms</option>
              <option value="astrology">Astrology</option>
              <option value="vastu">Vastu</option>
              <option value="poojari">Poojari</option>
              <option value="handyman">Handyman</option>
            </select>
            <input
              className="h-8 min-w-[180px] flex-1 rounded-md border border-[#C8D0DC] px-2 text-xs"
              placeholder="Search by name, ID, phone, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            {loading && <span className="text-muted-foreground">Loading…</span>}
            {error && <span className="text-red-500">{error}</span>}
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Photo</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Name</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Specialization</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Verification</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Plan</th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="rounded-md px-3 py-4 text-center text-muted-foreground">
                      {loading ? "Loading…" : "No subscribers found."}
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => (
                    <tr
                      key={row.id}
                      className={`cursor-pointer bg-white shadow-sm ${selectedId === row.id ? "ring-1 ring-primary" : ""}`}
                      onClick={() => setSelectedId(row.id)}
                    >
                      <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                      <td className="px-3 py-2">
                        <div className="h-7 w-7 rounded-full bg-[#E2E8F0]" />
                      </td>
                      <td className="px-3 py-2 font-medium text-foreground">{row.name}</td>
                      <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                      <td className="px-3 py-2 text-muted-foreground">{row.specialization}</td>
                      <td className="px-3 py-2">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-3 py-2">
                        <StatusBadge status={row.verification} />
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">{row.plan}</td>
                      <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.joined}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subscriber Detail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          {!selectedId ? (
            <p className="text-muted-foreground">Select a subscriber from the table above.</p>
          ) : detailLoading ? (
            <p className="text-muted-foreground">Loading detail…</p>
          ) : detail ? (
            <>
              <div className="flex flex-wrap items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-[#E2E8F0]" />
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {detail.businessProfile?.businessName ?? detail.subscriberId}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {detail.platform} Platform
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    ID: {detail.subscriberId} · {(detail.subscription as any)?.planName ?? "—"} Plan
                  </div>
                </div>
              </div>

              <Tabs defaultValue="profile" className="mt-2">
                <TabsList className="mb-3 grid w-full grid-cols-6 text-[11px]">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="subscription">Subscription</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  <TabsTrigger value="activity">Activity Log</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">Personal Details</div>
                    <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                      <div>Name: {detail.user?.profile?.displayName ?? detail.user?.profile?.firstName ?? detail.user?.email ?? "—"}</div>
                      <div>Email: {detail.user?.email ?? "—"}</div>
                      <div>Phone: {detail.user?.phone ?? "—"}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">Business Details</div>
                    <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                      <div>Business Name: {detail.businessProfile?.businessName ?? "—"}</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">Verification</div>
                    <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                      Status: {detail.verification?.status ?? "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">Performance Snapshot</div>
                    <div className="mt-1 grid grid-cols-2 gap-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                      <div>
                        <div className="text-[10px] text-muted-foreground">Total Jobs</div>
                        <div className="text-sm font-semibold text-foreground">{detail.stats?.totalBookings ?? "—"}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground">Avg. Rating</div>
                        <div className="text-sm font-semibold text-foreground">{detail.stats?.averageRating ?? "—"}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">Could not load subscriber detail. Backend may not implement GET /api/admin/subscribers/{selectedId} yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
