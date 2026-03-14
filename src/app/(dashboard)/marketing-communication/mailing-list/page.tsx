"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MailingListPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Mailing Lists"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Mailing Lists" },
        ]}
        primaryActionLabel="+ Create New List"
        onPrimaryAction={() => undefined}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Mailing Lists</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    List Name
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subscribers
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Growth
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Last Sent
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "All Users",
                    subscribers: "15,750",
                    growth: "+5%",
                    lastSent: "15 Mar",
                  },
                  {
                    name: "All Subscribers",
                    subscribers: "1,250",
                    growth: "+3%",
                    lastSent: "14 Mar",
                  },
                  {
                    name: "All Customers",
                    subscribers: "14,500",
                    growth: "+5%",
                    lastSent: "15 Mar",
                  },
                  {
                    name: "Astrology Platform",
                    subscribers: "5,650",
                    growth: "+4%",
                    lastSent: "14 Mar",
                  },
                  {
                    name: "Vastu Platform",
                    subscribers: "3,480",
                    growth: "+3%",
                    lastSent: "13 Mar",
                  },
                  {
                    name: "Poojari Platform",
                    subscribers: "4,170",
                    growth: "+4%",
                    lastSent: "14 Mar",
                  },
                  {
                    name: "Handyman Platform",
                    subscribers: "2,450",
                    growth: "+6%",
                    lastSent: "15 Mar",
                  },
                  {
                    name: "Leads (Not Converted)",
                    subscribers: "850",
                    growth: "+8%",
                    lastSent: "12 Mar",
                  },
                ].map((row) => (
                  <tr key={row.name} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.subscribers}
                    </td>
                    <td className="px-3 py-2 text-[#28A745]">{row.growth}</td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.lastSent}
                    </td>
                    <td className="rounded-r-md px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        <Button size="xs" variant="outline">
                          Send
                        </Button>
                        <Button size="xs" variant="outline">
                          Edit
                        </Button>
                        <Button size="xs" variant="outline">
                          Export
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            List Details — All Users
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Total Subscribers
              </div>
              <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2 text-sm font-semibold text-foreground">
                15,750
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Active (last 30 days)
              </div>
              <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2 text-sm font-semibold text-foreground">
                12,450 (79%)
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Unsubscribed / Bounced (this month)
              </div>
              <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2 text-sm font-semibold text-foreground">
                125 unsubscribed · 45 bounced
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="text-[11px] font-medium text-muted-foreground">
              Subscriber Sample
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="text-xs">
                Export List
              </Button>
              <Button size="sm" variant="outline" className="text-xs">
                Import Subscribers
              </Button>
              <Button size="sm" variant="outline" className="text-xs">
                Clean List
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="mt-2 min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Email
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Name
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Joined
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Last Open
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    email: "rajesh@email.com",
                    name: "Rajesh K.",
                    platform: "All",
                    joined: "15 Jan",
                    lastOpen: "2 days ago",
                  },
                  {
                    email: "priya@email.com",
                    name: "Priya S.",
                    platform: "Astrology",
                    joined: "20 Jan",
                    lastOpen: "1 day ago",
                  },
                  {
                    email: "amit@email.com",
                    name: "Amit M.",
                    platform: "Handyman",
                    joined: "05 Feb",
                    lastOpen: "5 days ago",
                  },
                ].map((row) => (
                  <tr key={row.email} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.email}
                    </td>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.joined}
                    </td>
                    <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                      {row.lastOpen}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

