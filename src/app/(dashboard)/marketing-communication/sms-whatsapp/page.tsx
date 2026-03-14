"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SmsWhatsappPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="SMS & WhatsApp Integration"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "SMS / WhatsApp Integration" },
        ]}
      />

      <p className="text-sm text-muted-foreground">All Services Operational</p>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">SMS Configuration</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Provider</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Balance</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white shadow-sm">
                <td className="rounded-l-md px-3 py-2 font-medium text-foreground">Twilio</td>
                <td className="px-3 py-2 text-[#28A745]">Connected</td>
                <td className="px-3 py-2 text-muted-foreground">₹5,200</td>
                <td className="rounded-r-md px-3 py-2">
                  <Button size="xs" variant="outline">Configure</Button>
                  <Button size="xs" variant="outline" className="ml-1">Test</Button>
                </td>
              </tr>
              <tr className="bg-white shadow-sm">
                <td className="rounded-l-md px-3 py-2 font-medium text-foreground">MSG91</td>
                <td className="px-3 py-2 text-muted-foreground">Disabled</td>
                <td className="px-3 py-2 text-muted-foreground">—</td>
                <td className="rounded-r-md px-3 py-2">
                  <Button size="xs" variant="outline">Connect</Button>
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">WhatsApp Configuration</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Provider</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Templates</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white shadow-sm">
                <td className="rounded-l-md px-3 py-2 font-medium text-foreground">WhatsApp Business API</td>
                <td className="px-3 py-2 text-[#28A745]">Connected</td>
                <td className="px-3 py-2 text-muted-foreground">8 approved</td>
                <td className="rounded-r-md px-3 py-2">
                  <Button size="xs" variant="outline">Configure</Button>
                  <Button size="xs" variant="outline" className="ml-1">Test</Button>
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">WhatsApp Templates</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Template Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Language</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Used</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "booking_confirmation", status: "Approved", language: "English", lastUsed: "15 Mar" },
                { name: "payment_receipt", status: "Approved", language: "English", lastUsed: "15 Mar" },
                { name: "reminder_message", status: "Approved", language: "English", lastUsed: "14 Mar" },
                { name: "review_request", status: "Pending", language: "English", lastUsed: "—" },
              ].map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.status}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.language}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.lastUsed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
