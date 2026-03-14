"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Notification Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Notification Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Send Notification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Title
            </div>
            <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Message
            </div>
            <textarea className="min-h-[80px] w-full rounded-md border border-[#C8D0DC] px-2 py-1 text-xs" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Target Audience
            </div>
            <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
              {[
                "All Users",
                "All Customers",
                "All Subscribers",
                "Specific Platform",
                "Specific Users",
                "Filter by Location / Service / Activity",
              ].map((label) => (
                <label key={label} className="flex items-center gap-2">
                  <input type="checkbox" className="h-3 w-3" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Channel
            </div>
            <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
              {["Push Notification", "In-App Notification", "Email", "SMS", "WhatsApp"].map(
                (label, idx) => (
                  <label key={label} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-3 w-3"
                      defaultChecked={idx < 2}
                    />
                    <span>{label}</span>
                  </label>
                ),
              )}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Schedule
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1">
                <input type="radio" name="schedule" defaultChecked />
                <span>Send Now</span>
              </label>
              <label className="flex items-center gap-1">
                <input type="radio" name="schedule" />
                <span>Schedule for later</span>
              </label>
              <input
                type="date"
                className="h-8 rounded-md border border-[#C8D0DC] px-2 text-xs"
              />
              <input
                type="time"
                className="h-8 rounded-md border border-[#C8D0DC] px-2 text-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Save as Draft
            </Button>
            <Button size="sm" className="text-xs">
              Send Notification
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Notification History</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  ID
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Title
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Audience
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Channel
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Sent
                </th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Opens
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: "N001",
                  title: "New Year Offer",
                  audience: "All Users",
                  channel: "Push, Email",
                  sent: "15 Mar",
                  opens: "8,450",
                },
                {
                  id: "N002",
                  title: "Booking Reminder",
                  audience: "450 customers",
                  channel: "Push, SMS",
                  sent: "15 Mar",
                  opens: "320",
                },
                {
                  id: "N003",
                  title: "Payment Due",
                  audience: "25 subscribers",
                  channel: "Email, SMS",
                  sent: "14 Mar",
                  opens: "22",
                },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                    {row.id}
                  </td>
                  <td className="px-3 py-2 font-medium text-foreground">
                    {row.title}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.audience}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.channel}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.sent}
                  </td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                    {row.opens}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

