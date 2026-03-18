"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { toast } from "sonner";
import {
  getRevenueBreakdown,
  getRevenueReport,
  getUsersReport,
  getBookingsReport,
} from "@/lib/api/admin/analytics";
import type { Platform } from "@/types/backend";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import {
  startOfMonth,
  endOfMonth,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
  subMonths,
} from "date-fns";
import { useEffect, useMemo, useState } from "react";

export default function ReportsPage() {
  const { token } = useAuthStore();

  const [dateRange, setDateRange] = useState<"this-month" | "last-quarter" | "this-year">("this-month");
  const [platform, setPlatform] = useState<Platform | "all">("all");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [revenueReport, setRevenueReport] = useState<any | null>(null);
  const [revenueBreakdown, setRevenueBreakdown] = useState<any | null>(null);
  const [usersReport, setUsersReport] = useState<any | null>(null);
  const [bookingsReport, setBookingsReport] = useState<any | null>(null);

  const { fromISO, toISO } = useMemo(() => {
    const now = new Date();
    if (dateRange === "this-month") {
      return {
        fromISO: startOfMonth(now).toISOString(),
        toISO: endOfMonth(now).toISOString(),
      };
    }
    if (dateRange === "last-quarter") {
      const lastQ = subMonths(now, 3);
      return {
        fromISO: startOfQuarter(lastQ).toISOString(),
        toISO: endOfQuarter(lastQ).toISOString(),
      };
    }
    return {
      fromISO: startOfYear(now).toISOString(),
      toISO: endOfYear(now).toISOString(),
    };
  }, [dateRange]);

  useEffect(() => {
    if (!token) return;
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const platformParam = platform === "all" ? undefined : (platform as Platform);
        const [rev, breakdown, users, bookings] = await Promise.all([
          getRevenueReport(token, { from: fromISO, to: toISO, groupBy: "day", platform: platformParam }),
          getRevenueBreakdown(token, { from: fromISO, to: toISO, groupBy: "day", platform: platformParam }),
          getUsersReport(token, { from: fromISO, to: toISO, groupBy: "day" }),
          getBookingsReport(token, { from: fromISO, to: toISO, platform: platformParam }),
        ]);

        if (rev.success) setRevenueReport(rev.data ?? null);
        else setError(rev.error?.message ?? "Failed to load revenue report");

        if (breakdown.success) setRevenueBreakdown(breakdown.data ?? null);
        else setError((prev) => prev ?? (breakdown.error?.message ?? "Failed to load revenue breakdown"));

        if (users.success) setUsersReport(users.data ?? null);
        else setError((prev) => prev ?? (users.error?.message ?? "Failed to load users report"));

        if (bookings.success) setBookingsReport(bookings.data ?? null);
        else setError((prev) => prev ?? (bookings.error?.message ?? "Failed to load bookings report"));
      } catch (e: any) {
        setError(e?.message ?? "Unexpected error while loading reports");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [token, fromISO, toISO, platform]);

  const revenueChartData = revenueReport?.chartData ?? [];
  const revenueLineData = useMemo(
    () =>
      revenueChartData.map((d: any) => ({
        ...d,
        x: d.date ?? d.week ?? d.month ?? "",
      })),
    [revenueChartData],
  );
  const revenueSummary = revenueReport?.summary ?? null;
  const usersSummary = usersReport?.summary ?? null;
  const usersGrowth = usersReport?.growthData ?? [];
  const popularServices = bookingsReport?.popularServices ?? [];

  const breakdownSummary = revenueBreakdown?.summary ?? null;
  const breakdownData = [
    { name: "Commissions", value: breakdownSummary?.commissions ?? 0 },
    { name: "Subscriptions", value: breakdownSummary?.subscriptions ?? 0 },
    { name: "Retail", value: breakdownSummary?.retail ?? 0 },
  ].filter((x) => typeof x.value === "number");

  const COLORS = ["#16A34A", "#2563EB", "#F59E0B", "#7C3AED"];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        breadcrumb={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports & Analytics" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-[2fr,1fr]">
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-muted-foreground">Date Range</span>
            <Select value={dateRange} onValueChange={(v) => setDateRange(v as any)}>
              <SelectTrigger className="h-8 w-40 text-xs">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-muted-foreground">Platform</span>
            <Select value={platform} onValueChange={(v) => setPlatform(v as any)}>
              <SelectTrigger className="h-8 w-44 text-xs">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="astrology">Astrology</SelectItem>
                <SelectItem value="vastu">Vastu</SelectItem>
                <SelectItem value="poojari">Poojari</SelectItem>
                <SelectItem value="handyman">Handyman</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => {
              toast.info("Export will be wired to backend endpoints soon.");
            }}
          >
            Export
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="relative overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">
              {revenueSummary?.totalRevenue != null ? `₹${revenueSummary.totalRevenue.toLocaleString("en-IN")}` : loading ? "…" : "—"}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Total Bookings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">
              {bookingsReport?.summary?.totalBookings != null
                ? bookingsReport.summary.totalBookings.toLocaleString("en-IN")
                : loading
                  ? "…"
                  : "—"}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              New Customers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">
              {usersSummary?.newInPeriod != null ? usersSummary.newInPeriod.toLocaleString("en-IN") : loading ? "…" : "—"}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && !revenueChartData.length ? (
              <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
                Loading…
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueLineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="amount" name="Revenue" stroke="#16A34A" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && !breakdownData.length ? (
              <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
                Loading…
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={breakdownData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      label
                    >
                      {breakdownData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && !usersGrowth.length ? (
              <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
                Loading…
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={usersGrowth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" name="New users" fill="#2563EB" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Service Category Popularity</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && !popularServices.length ? (
              <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
                Loading…
              </div>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={popularServices}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="serviceId" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" name="Bookings" fill="#F59E0B" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

