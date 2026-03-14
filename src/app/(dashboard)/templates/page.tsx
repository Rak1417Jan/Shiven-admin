"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function TemplatesManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Templates Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management" },
        ]}
      />

      <Tabs defaultValue="message">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="message">Message Templates</TabsTrigger>
          <TabsTrigger value="email">Email Templates</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp Templates</TabsTrigger>
          <TabsTrigger value="invoice">Invoice Templates</TabsTrigger>
          <TabsTrigger value="report">Report Templates</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Message Templates</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Template ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Purpose</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Updated</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "TMP001", name: "Booking Confirmation", purpose: "Customer notification", platform: "All", updated: "15 Mar", status: "Active" },
                { id: "TMP002", name: "Payment Receipt", purpose: "Transaction notification", platform: "All", updated: "14 Mar", status: "Active" },
                { id: "TMP003", name: "Reminder Message", purpose: "Pre-service reminder", platform: "All", updated: "13 Mar", status: "Active" },
                { id: "TMP004", name: "Review Request", purpose: "Post-service feedback", platform: "All", updated: "12 Mar", status: "Active" },
                { id: "TMP005", name: "Welcome Email", purpose: "New subscriber", platform: "All", updated: "10 Mar", status: "Active" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.purpose}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.updated}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
