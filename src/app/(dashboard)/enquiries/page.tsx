"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EnquiryManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Enquiry Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Enquiry Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Enquiries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-md bg-[#2E5FA3] px-3 py-1 text-[11px] font-medium text-white">
              New
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              In Progress
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Resolved
            </button>
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Escalated
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    From
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subject
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Date
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Priority
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "ENQ001",
                    from: "Rajesh K.",
                    platform: "Handyman",
                    subject: "Booking not confirmed",
                    date: "16 Mar",
                    priority: "High",
                    status: "New",
                  },
                  {
                    id: "ENQ002",
                    from: "Dr. Aashish",
                    platform: "Astrology",
                    subject: "Profile update issue",
                    date: "16 Mar",
                    priority: "Medium",
                    status: "In Progress",
                  },
                  {
                    id: "ENQ003",
                    from: "Priya S.",
                    platform: "Vastu",
                    subject: "Payment failed",
                    date: "15 Mar",
                    priority: "High",
                    status: "Assigned",
                  },
                  {
                    id: "ENQ004",
                    from: "New User",
                    platform: "General",
                    subject: "How to register?",
                    date: "15 Mar",
                    priority: "Low",
                    status: "Resolved",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {row.from}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.subject}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.date}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.priority}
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
    </div>
  );
}

