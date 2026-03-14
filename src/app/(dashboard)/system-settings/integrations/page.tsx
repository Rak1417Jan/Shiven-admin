"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function IntegrationsPage() {
  const sections = [
    {
      title: "Payment Gateways",
      rows: [
        { name: "Razorpay", status: "Connected", connectedOn: "01 Jan 2024", lastSync: "Live" },
        { name: "Stripe", status: "Connected", connectedOn: "15 Jan 2024", lastSync: "Live" },
        { name: "PayPal", status: "Disabled", connectedOn: "—", lastSync: "—" },
      ],
    },
    {
      title: "Communication Services",
      rows: [
        { name: "Twilio (SMS)", status: "Connected", connectedOn: "05 Jan 2024", lastSync: "Live" },
        { name: "WhatsApp Business API", status: "Connected", connectedOn: "10 Jan 2024", lastSync: "Live" },
        { name: "SendGrid (Email)", status: "Connected", connectedOn: "01 Jan 2024", lastSync: "Live" },
      ],
    },
    {
      title: "Analytics & Tracking",
      rows: [
        { name: "Google Analytics", status: "Connected", connectedOn: "01 Feb 2024", lastSync: "Live" },
        { name: "Mixpanel", status: "Connected", connectedOn: "15 Feb 2024", lastSync: "Live" },
      ],
    },
    {
      title: "Maps & Location",
      rows: [
        { name: "Google Maps API", status: "Connected", connectedOn: "01 Jan 2024", lastSync: "Live" },
        { name: "Mapbox", status: "Disabled", connectedOn: "—", lastSync: "—" },
      ],
    },
    {
      title: "Social Media",
      rows: [
        { name: "Facebook Login", status: "Connected", connectedOn: "01 Mar 2024", lastSync: "Live" },
        { name: "Google Login", status: "Connected", connectedOn: "01 Mar 2024", lastSync: "Live" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Third Party Apps Integration"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "3rd Party Apps Integration" },
        ]}
      />

      <p className="text-sm text-muted-foreground">8/8 Integrations Active | All Systems Operational</p>

      {sections.map((section) => (
        <Card key={section.title}>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Integration</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Connected On</th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row) => (
                  <tr key={row.name} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                    <td className="px-3 py-2 text-muted-foreground">{row.status}</td>
                    <td className="px-3 py-2 text-muted-foreground">{row.connectedOn}</td>
                    <td className="rounded-r-md px-3 py-2">
                      <div className="flex gap-1">
                        <Button size="xs" variant="outline">Configure</Button>
                        <Button size="xs" variant="outline">Test</Button>
                        <Button size="xs" variant="outline">Disconnect</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
