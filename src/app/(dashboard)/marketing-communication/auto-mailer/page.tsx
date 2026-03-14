"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AutoMailerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Auto-Mailer System"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Auto-Mailer System" },
        ]}
      />

      <Tabs defaultValue="campaigns">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <CardTitle className="text-sm font-semibold">Campaigns</CardTitle>
          <Button size="sm" className="text-xs">
            + Create Campaign
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Campaign
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Audience
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Schedule
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Open Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Weekly Newsletter",
                    audience: "All Users",
                    schedule: "Every Monday",
                    status: "Active",
                    openRate: "45%",
                  },
                  {
                    name: "New Subscriber Welcome",
                    audience: "New Subscribers",
                    schedule: "Immediate",
                    status: "Active",
                    openRate: "68%",
                  },
                  {
                    name: "Abandoned Booking Reminder",
                    audience: "Customers",
                    schedule: "24 hrs after",
                    status: "Active",
                    openRate: "52%",
                  },
                  {
                    name: "Birthday/Anniversary",
                    audience: "Customers",
                    schedule: "Daily",
                    status: "Active",
                    openRate: "71%",
                  },
                ].map((row) => (
                  <tr key={row.name} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.audience}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.schedule}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.status}
                    </td>
                    <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                      {row.openRate}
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
          <CardTitle className="text-sm font-semibold">Create Campaign</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Campaign Name
              </div>
              <Input className="h-8 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Audience
              </div>
              <Select>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Select Mailing List" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-users">All Users</SelectItem>
                  <SelectItem value="subscribers">All Subscribers</SelectItem>
                  <SelectItem value="customers">All Customers</SelectItem>
                  <SelectItem value="leads">Leads (Not Converted)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Template
              </div>
              <Select>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Select Template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome">Welcome Email</SelectItem>
                  <SelectItem value="newsletter">Weekly Newsletter</SelectItem>
                  <SelectItem value="reminder">Reminder</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Schedule
              </div>
              <Select defaultValue="immediate">
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              A/B Test
            </div>
            <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
              <label className="flex items-center gap-1">
                <input type="checkbox" className="h-3 w-3" />
                <span>Enable A/B Test (Test 20% audience)</span>
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Save as Draft
            </Button>
            <Button size="sm" className="text-xs">
              Create Campaign
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

