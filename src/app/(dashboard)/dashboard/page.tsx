"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { checkReady, ReadyStatus } from "@/lib/api/health";
import { getDashboard, type DashboardData } from "@/lib/api/admin/dashboard";
import { clearSystemCache, startSystemBackup } from "@/lib/api/admin/system";
import { sendBroadcastNotification } from "@/lib/api/admin/notifications";
import { useAuthStore } from "@/store/auth";

export default function DashboardPage() {
  const { token } = useAuthStore();

  const [health, setHealth] = useState<ReadyStatus | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);

  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [isLoadingDashboard, setIsLoadingDashboard] = useState(false);

  useEffect(() => {
    async function loadHealth() {
      const res = await checkReady();
      if (res.success && res.data) {
        setHealth(res.data);
        setHealthError(null);
      } else if (!res.success) {
        setHealthError("error" in res ? res.error?.message ?? "Failed to connect to backend" : "Failed to connect to backend");
      } else {
        setHealthError("Failed to connect to backend");
      }
    }

    loadHealth();
  }, []);

  useEffect(() => {
    const t = token;
    if (!t) return;
    const authToken = t;

    async function loadDashboard() {
      setIsLoadingDashboard(true);
      const res = await getDashboard(authToken);

      if (res.success && res.data) {
        setDashboard(res.data);
        setDashboardError(null);
      } else if ("error" in res) {
        setDashboardError("error" in res ? res.error?.message ?? "Failed to load dashboard" : "Failed to load dashboard");
      } else {
        setDashboardError("Failed to load dashboard");
      }

      setIsLoadingDashboard(false);
    }

    loadDashboard();
  }, [token]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dashboard" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard
          label="Total Users"
          value={
            dashboard
              ? dashboard.summary.totalUsers.toLocaleString()
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
        <StatCard
          label="Total Subscribers"
          value={
            dashboard
              ? dashboard.summary.totalSubscribers.toLocaleString()
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
        <StatCard
          label="Total Customers"
          value={
            dashboard
              ? dashboard.summary.totalCustomers.toLocaleString()
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
        <StatCard
          label="Total Bookings"
          value={
            dashboard
              ? dashboard.summary.totalBookings.toLocaleString()
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
        <StatCard
          label="Revenue (Total)"
          value={
            dashboard
              ? `₹${dashboard.summary.totalRevenue.toLocaleString("en-IN")}`
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
        <StatCard
          label="Avg. Rating"
          value={
            dashboard
              ? dashboard.summary.averageRating.toFixed(1)
              : isLoadingDashboard
              ? "Loading..."
              : "—"
          }
        />
      </section>

      {dashboardError && (
        <p className="text-sm text-red-500">Failed to load dashboard: {dashboardError}</p>
      )}

      <section className="grid gap-4 lg:grid-cols-4">
        {dashboard && dashboard.platforms && dashboard.platforms.length > 0 ? (
          dashboard.platforms.map((platform: any) => (
            <Card key={platform.name} className="border border-[#C8D0DC]">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {platform.name ?? "Platform"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subscribers</span>
                  <span className="font-medium text-foreground">
                    {(platform.subscribers ?? 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customers</span>
                  <span className="font-medium text-foreground">
                    {(platform.customers ?? 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jobs / Bookings</span>
                  <span className="font-medium text-foreground">
                    {(platform.jobs ?? platform.bookings ?? 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium text-foreground">
                    {platform.revenue ??
                      (platform.revenueAmount
                        ? `₹${platform.revenueAmount.toLocaleString("en-IN")}`
                        : "—")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rating</span>
                  <span className="font-medium text-foreground">
                    {platform.rating ?? "—"}
                  </span>
                </div>
                <div className="pt-2">
                  <Link
                    href="/reports"
                    className="inline-flex text-[11px] font-medium text-primary hover:underline"
                  >
                    Manage
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border border-dashed border-[#C8D0DC] lg:col-span-4">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                Platform performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                No platform analytics available yet from the backend.
              </p>
            </CardContent>
          </Card>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr,1.4fr]">
        <Card className="border border-[#C8D0DC]">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-1 text-xs">
                <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Time
                    </th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Activity
                    </th>
                    <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Target
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard && dashboard.recentActivities && dashboard.recentActivities.length > 0 ? (
                    dashboard.recentActivities.map((activity, index) => (
                      <tr key={activity.timestamp + activity.actionType + index} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                          {new Date(activity.timestamp).toLocaleString()}
                        </td>
                        <td className="px-3 py-2 text-foreground">
                          {activity.actionType}
                        </td>
                        <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                          {activity.targetType}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="bg-white shadow-sm">
                      <td
                        className="rounded-md px-3 py-4 text-center text-muted-foreground"
                        colSpan={3}
                      >
                        {isLoadingDashboard
                          ? "Loading activities..."
                          : "No recent activities available."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-[#C8D0DC]">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Pending Verifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <p className="text-muted-foreground">
                Total pending subscriber/provider verifications:
              </p>
              <p className="text-lg font-semibold text-foreground">
                {dashboard ? dashboard.pendingVerifications : isLoadingDashboard ? "Loading..." : "—"}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-[#C8D0DC]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              System Health Monitor
              {health ? (
                health.status === "ready" ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                )
              ) : healthError ? (
                <AlertCircle className="h-4 w-4 text-red-500" />
              ) : (
                <span className="flex h-4 w-4 animate-spin items-center justify-center rounded-full border-b-2 border-primary" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-xs md:grid-cols-2">
              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">Server Status</span>
                {healthError ? (
                  <span className="text-[12px] font-semibold text-red-500">Backend Offline</span>
                ) : health ? (
                  <span className={`text-[12px] font-semibold ${health.status === "ready" ? "text-[#28A745]" : "text-orange-500"}`}>
                    {health.status === "ready" ? "Operational" : "Degraded"}
                  </span>
                ) : (
                  <span className="text-[12px] font-semibold text-muted-foreground">Checking...</span>
                )}
              </div>
              
              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">Database</span>
                <span
                  className={`text-[12px] font-semibold ${
                    (dashboard?.systemHealth.database ?? health?.services.database) === "connected"
                      ? "text-[#28A745]"
                      : "text-red-500"
                  }`}
                >
                  {dashboard
                    ? dashboard.systemHealth.database
                    : health
                    ? health.services.database
                    : healthError
                    ? "Disconnected"
                    : "Checking..."}
                </span>
              </div>

              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">Redis Cache</span>
                <span
                  className={`text-[12px] font-semibold ${
                    (dashboard?.systemHealth.redis ?? health?.services.redis) === "connected"
                      ? "text-[#28A745]"
                      : "text-red-500"
                  }`}
                >
                  {dashboard
                    ? dashboard.systemHealth.redis
                    : health
                    ? health.services.redis
                    : healthError
                    ? "Disconnected"
                    : "Checking..."}
                </span>
              </div>

              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">Payment Gateway</span>
                <span className="text-[12px] font-semibold text-[#28A745]">(Mock) Connected</span>
              </div>
              
              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">SMS / Email Service</span>
                <span className="text-[12px] font-semibold text-[#28A745]">(Mock) Connected</span>
              </div>

              <div className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="text-[11px] font-medium text-muted-foreground">WhatsApp API</span>
                <span className="text-[12px] font-semibold text-[#28A745]">(Mock) Connected</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-[#C8D0DC]">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-xs sm:grid-cols-2">
              <Link
                href="/staff-tasks/staff-management"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Add New Admin Staff</span>
                <span className="text-[10px] text-muted-foreground">Manage roles</span>
              </Link>
              <button
                type="button"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 text-left hover:bg-white"
                onClick={async () => {
                  if (!token) return;
                  const res = await sendBroadcastNotification(token, {
                    audience: "all",
                    channels: ["push", "email"],
                    title: "Admin Broadcast",
                    body: "Broadcast triggered from dashboard quick action.",
                    data: { source: "dashboard-quick-action" },
                  });
                  if (res.success) {
                    toast.success(res.message || "Broadcast sent");
                  } else {
                    toast.error("error" in res ? res.error?.message ?? "Failed to send broadcast" : "Failed to send broadcast");
                  }
                }}
              >
                <span>Send Broadcast Notification</span>
                <span className="text-[10px] text-muted-foreground">All users</span>
              </button>
              <Link
                href="/reports"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Generate Monthly Report</span>
                <span className="text-[10px] text-muted-foreground">Download</span>
              </Link>
              <button
                type="button"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 text-left hover:bg-white"
                onClick={async () => {
                  if (!token) return;
                  const res = await startSystemBackup(token);
                  if (res.success && res.data) {
                    toast.success(
                      res.message ||
                        `Backup started (job ${res.data.jobId}, status ${res.data.status})`,
                    );
                  } else {
                    toast.error("error" in res ? res.error?.message ?? "Failed to start backup" : "Failed to start backup");
                  }
                }}
              >
                <span>Run System Backup</span>
                <span className="text-[10px] text-muted-foreground">Maintenance</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 text-left hover:bg-white"
                onClick={async () => {
                  if (!token) return;
                  const res = await clearSystemCache(token, { scope: "all" });
                  if (res.success) {
                    toast.success(res.message || "Cache cleared");
                  } else {
                    toast.error("error" in res ? res.error?.message ?? "Failed to clear cache" : "Failed to clear cache");
                  }
                }}
              >
                <span>Clear Cache</span>
                <span className="text-[10px] text-muted-foreground">Troubleshoot</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
