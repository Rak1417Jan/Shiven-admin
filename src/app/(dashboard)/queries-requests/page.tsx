"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function QueriesRequestsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Queries & Requests Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Queries & Requests" },
        ]}
      />

      <Tabs defaultValue="customer">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="customer">Customer Queries</TabsTrigger>
          <TabsTrigger value="subscriber">Subscriber Queries</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="escalated">Escalated</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Queries</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">From</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Query</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Priority</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "Q001", from: "Rajesh K. (Customer)", type: "Technical", platform: "Astrology", query: "Can't load kundli...", date: "16 Mar", priority: "High", status: "Open" },
                { id: "Q002", from: "Dr. Aashish (Subscriber)", type: "Payment", platform: "Astrology", query: "Payment not received", date: "16 Mar", priority: "High", status: "In Progress" },
                { id: "Q003", from: "Priya S. (Customer)", type: "Booking", platform: "Handyman", query: "Need to reschedule", date: "15 Mar", priority: "Medium", status: "Open" },
                { id: "Q004", from: "Pandit Gopal (Subscriber)", type: "Profile", platform: "Poojari", query: "Can't update services", date: "15 Mar", priority: "Low", status: "Resolved" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.from}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.query}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.date}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.priority}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Reply to Query</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div>
            <div className="text-[11px] font-medium text-muted-foreground">Query Q001 — Rajesh K. (Customer)</div>
            <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">Can't load kundli page. Getting error 404.</div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-muted-foreground">Reply</div>
            <textarea className="mt-1 min-h-[80px] w-full rounded-md border border-[#C8D0DC] px-2 py-1 text-xs" placeholder="Type your reply..." />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" className="text-xs">Send Reply</Button>
            <Button size="sm" variant="outline" className="text-xs">Mark as Resolved</Button>
            <Button size="sm" variant="outline" className="text-xs">Escalate to Tech Team</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
