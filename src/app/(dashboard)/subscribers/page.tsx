"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function SubscribersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Management" },
        ]}
      />

      <Tabs defaultValue="all">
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
        <CardContent className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-md bg-[#2E5FA3] px-3 py-1 text-[11px] font-medium text-white">
              Bulk Verify
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Bulk Suspend
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Bulk Activate
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Export Selected
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Send Bulk Email
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subscriber
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Plan
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Verification
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Revenue (MTD)
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Last Active
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "SUB001",
                    name: "Dr. Aashish Sharma",
                    platform: "Astrology",
                    plan: "Premium",
                    status: "Active",
                    verification: "Verified",
                    revenue: "₹18,500",
                    lastActive: "Today",
                  },
                  {
                    id: "SUB002",
                    name: "Pandit Gopal",
                    platform: "Poojari",
                    plan: "Pro",
                    status: "Active",
                    verification: "Verified",
                    revenue: "₹15,200",
                    lastActive: "Today",
                  },
                  {
                    id: "SUB003",
                    name: "Dr. Vastu Sharma",
                    platform: "Vastu",
                    plan: "Basic",
                    status: "Active",
                    verification: "Pending",
                    revenue: "₹8,500",
                    lastActive: "Yesterday",
                  },
                  {
                    id: "SUB004",
                    name: "Rajesh Kumar",
                    platform: "Handyman",
                    plan: "Premium",
                    status: "Active",
                    verification: "Verified",
                    revenue: "₹24,500",
                    lastActive: "Today",
                  },
                  {
                    id: "SUB005",
                    name: "Astro Aditya",
                    platform: "Astrology",
                    plan: "Basic",
                    status: "Suspended",
                    verification: "Verified",
                    revenue: "₹0",
                    lastActive: "10 Mar",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.plan}
                    </td>
                    <td className="px-3 py-2">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-2">
                      <StatusBadge status={row.verification} />
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.revenue}
                    </td>
                    <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                      {row.lastActive}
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
          <CardTitle>Subscriber Verification Queue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subscriber
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Documents
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Submitted
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Dr. Vastu Sharma",
                    platform: "Vastu",
                    docs: "ID Proof, Certificate",
                    submitted: "17 Mar",
                    priority: "High",
                  },
                  {
                    name: "Pooja Didi",
                    platform: "Poojari",
                    docs: "ID Proof, Certificate, Reference",
                    submitted: "16 Mar",
                    priority: "Medium",
                  },
                  {
                    name: "Suresh Electrician",
                    platform: "Handyman",
                    docs: "ID Proof, License",
                    submitted: "16 Mar",
                    priority: "Medium",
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
                      {row.docs}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.submitted}
                    </td>
                    <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                      {row.priority}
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
          <CardTitle>Subscriber Analytics Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3 text-xs">
          <div className="space-y-2">
            <div className="text-[11px] font-medium text-muted-foreground">
              Total Subscribers
            </div>
            <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2 text-sm font-semibold text-foreground">
              1,250
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-[11px] font-medium text-muted-foreground">
              By Platform
            </div>
            <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
              <div className="flex justify-between">
                <span>Astrology</span>
                <span>450 (36%)</span>
              </div>
              <div className="flex justify-between">
                <span>Vastu</span>
                <span>280 (22%)</span>
              </div>
              <div className="flex justify-between">
                <span>Poojari</span>
                <span>320 (26%)</span>
              </div>
              <div className="flex justify-between">
                <span>Handyman</span>
                <span>200 (16%)</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-[11px] font-medium text-muted-foreground">
              By Status & Plan
            </div>
            <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
              <div className="flex justify-between">
                <span>Active</span>
                <span>1,150 (92%)</span>
              </div>
              <div className="flex justify-between">
                <span>Pending Verification</span>
                <span>75 (6%)</span>
              </div>
              <div className="flex justify-between">
                <span>Suspended</span>
                <span>25 (2%)</span>
              </div>
              <div className="mt-1 h-px bg-[#C8D0DC]" />
              <div className="flex justify-between">
                <span>Premium</span>
                <span>350 (28%)</span>
              </div>
              <div className="flex justify-between">
                <span>Pro</span>
                <span>500 (40%)</span>
              </div>
              <div className="flex justify-between">
                <span>Basic</span>
                <span>400 (32%)</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


