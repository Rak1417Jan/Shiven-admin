"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContactDeveloperPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Contact Developer / Technical Support"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Contact Developer" },
        ]}
      />

      <div className="flex flex-wrap gap-2">
        <Button size="sm" className="text-xs">Report Bug</Button>
        <Button size="sm" variant="outline" className="text-xs">Request Feature</Button>
        <Button size="sm" variant="outline" className="text-xs">Schedule Maintenance</Button>
        <Button size="sm" variant="outline" className="text-xs">View API Documentation</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Support Tickets</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Ticket ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Issue</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Reported By</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Priority</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "DEV001", issue: "Payment gateway timeout", reportedBy: "System", priority: "High", status: "In Progress", created: "16 Mar" },
                { id: "DEV002", issue: "Mobile app crash on login", reportedBy: "Customer Support", priority: "Critical", status: "Assigned", created: "16 Mar" },
                { id: "DEV003", issue: "Slow dashboard loading", reportedBy: "Admin", priority: "Medium", status: "Open", created: "15 Mar" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.issue}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.reportedBy}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.priority}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.status}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Developer Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div><strong>Latest Deployment:</strong> v2.5.0 — 15 Mar 2024</div>
          <div><strong>Next Scheduled Maintenance:</strong> 20 Mar 2024, 2:00 AM - 4:00 AM</div>
          <div><strong>API Status:</strong> All operational</div>
          <div><strong>Known Issues:</strong> 3 (View)</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" className="text-xs">View Error Logs</Button>
            <Button size="sm" variant="outline" className="text-xs">View Access Logs</Button>
            <Button size="sm" variant="outline" className="text-xs">View Audit Trail</Button>
            <Button size="sm" variant="outline" className="text-xs">Download Debug Info</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
