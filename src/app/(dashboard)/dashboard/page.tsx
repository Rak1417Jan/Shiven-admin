"use client";

import Link from "next/link";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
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
        <StatCard label="Total Platforms" value="4" trend={{ direction: "up", label: "All active" }} />
        <StatCard
          label="Total Users"
          value="15,750"
          trend={{ direction: "up", label: "↑ 12% vs last month" }}
        />
        <StatCard
          label="Active Subscribers"
          value="1,250"
          trend={{ direction: "up", label: "↑ 8% vs last month" }}
        />
        <StatCard
          label="Revenue (MTD)"
          value="₹42.5L"
          trend={{ direction: "up", label: "↑ 15% vs last month" }}
        />
        <StatCard
          label="Avg. Rating"
          value="4.7 / 5"
          trend={{ direction: "up", label: "+0.2 vs last month" }}
        />
        <StatCard
          label="Pending Actions"
          value="28"
          trend={{ direction: "down", label: "↓ 5% vs last week" }}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {[
          {
            name: "Astrology Platform",
            subscribers: 450,
            customers: 5200,
            jobs: 2850,
            revenue: "₹12.5L",
            rating: "4.8",
          },
          {
            name: "Vastu Platform",
            subscribers: 280,
            customers: 3200,
            jobs: 1850,
            revenue: "₹8.2L",
            rating: "4.7",
          },
          {
            name: "Poojari Platform",
            subscribers: 320,
            customers: 3850,
            jobs: 2100,
            revenue: "₹9.8L",
            rating: "4.9",
          },
          {
            name: "Handyman Platform",
            subscribers: 200,
            customers: 2250,
            jobs: 1650,
            revenue: "₹12.0L",
            rating: "4.6",
          },
        ].map((platform) => (
          <Card key={platform.name} className="border border-[#C8D0DC]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">{platform.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subscribers</span>
                <span className="font-medium text-foreground">
                  {platform.subscribers.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customers</span>
                <span className="font-medium text-foreground">
                  {platform.customers.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Jobs / Bookings</span>
                <span className="font-medium text-foreground">
                  {platform.jobs.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Revenue</span>
                <span className="font-medium text-foreground">
                  {platform.revenue}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rating</span>
                <span className="font-medium text-foreground">{platform.rating}</span>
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
        ))}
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
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Platform
                    </th>
                    <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      time: "5 min ago",
                      activity: "New subscriber registration: Rajesh Kumar (Plumber)",
                      platform: "Handyman",
                      status: "Pending Verification",
                    },
                    {
                      time: "15 min ago",
                      activity: "Payment issue reported: Booking #AST240315",
                      platform: "Astrology",
                      status: "Open",
                    },
                    {
                      time: "30 min ago",
                      activity: "New query from customer: Priya S.",
                      platform: "Vastu",
                      status: "Unanswered",
                    },
                    {
                      time: "1 hour ago",
                      activity: "Review flagged: 1-star inappropriate comment",
                      platform: "Poojari",
                      status: "Flagged",
                    },
                    {
                      time: "2 hours ago",
                      activity: "Subscription expired: 5 subscribers",
                      platform: "All",
                      status: "Auto-notified",
                    },
                  ].map((row) => (
                    <tr key={row.time + row.activity} className="bg-white shadow-sm">
                      <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                        {row.time}
                      </td>
                      <td className="px-3 py-2 text-foreground">{row.activity}</td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.platform}
                      </td>
                      <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                        {row.status}
                      </td>
                    </tr>
                  ))}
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
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-1 text-xs">
                <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Subscriber
                    </th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Platform
                    </th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Registered On
                    </th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Documents
                    </th>
                    <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "Pandit Gopal Sharma",
                      platform: "Poojari",
                      registeredOn: "17 Mar 2024",
                      docs: "3/3 Uploaded",
                    },
                    {
                      name: "Dr. Vastu Sharma",
                      platform: "Vastu",
                      registeredOn: "17 Mar 2024",
                      docs: "2/3 Uploaded",
                    },
                    {
                      name: "Rajesh Kumar (Plumber)",
                      platform: "Handyman",
                      registeredOn: "16 Mar 2024",
                      docs: "3/3 Uploaded",
                    },
                    {
                      name: "Astro Aditya",
                      platform: "Astrology",
                      registeredOn: "16 Mar 2024",
                      docs: "3/3 Uploaded",
                    },
                  ].map((row) => (
                    <tr key={row.name} className="bg-white shadow-sm">
                      <td className="rounded-l-md px-3 py-2 font-medium text-foreground">
                        {row.name}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.platform}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.registeredOn}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.docs}
                      </td>
                      <td className="rounded-r-md px-3 py-2">
                        <div className="flex flex-wrap gap-1">
                          <button className="rounded-md bg-[#2E5FA3] px-2 py-1 text-[10px] font-medium text-white">
                            Verify
                          </button>
                          <button className="rounded-md border border-[#C8D0DC] px-2 py-1 text-[10px] font-medium text-muted-foreground">
                            Reject
                          </button>
                          <button className="rounded-md border border-[#C8D0DC] px-2 py-1 text-[10px] font-medium text-muted-foreground">
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="border border-[#C8D0DC]">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">System Health Monitor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-xs md:grid-cols-2">
              {[
                { label: "Server Status", value: "Operational (99.98% uptime)" },
                { label: "Database", value: "Connected" },
                { label: "Payment Gateway", value: "Razorpay, Stripe — Connected" },
                { label: "SMS / Email Service", value: "Connected" },
                { label: "WhatsApp API", value: "Connected" },
                { label: "3rd Party Integrations", value: "8 / 8 Operational" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2"
                >
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-[12px] font-semibold text-[#28A745]">
                    {item.value}
                  </span>
                </div>
              ))}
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
              <Link
                href="/notifications"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Send Broadcast Notification</span>
                <span className="text-[10px] text-muted-foreground">All users</span>
              </Link>
              <Link
                href="/reports"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Generate Monthly Report</span>
                <span className="text-[10px] text-muted-foreground">Download</span>
              </Link>
              <Link
                href="/system-settings/platform-configuration"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Run System Backup</span>
                <span className="text-[10px] text-muted-foreground">Maintenance</span>
              </Link>
              <Link
                href="/system-settings/platform-configuration"
                className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 hover:bg-white"
              >
                <span>Clear Cache</span>
                <span className="text-[10px] text-muted-foreground">Troubleshoot</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

