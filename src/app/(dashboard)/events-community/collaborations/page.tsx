"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CollaborationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Collaborations Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Collaborations" },
        ]}
        primaryActionLabel="+ New Collaboration"
        onPrimaryAction={() => undefined}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Active Collaborations</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Collaboration</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Partners</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Start</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">End</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Vastu Workshop Series", partners: "Dr. Vastu, Dr. Aashish", platform: "Vastu, Astrology", type: "Webinar", start: "01 Mar", end: "30 Mar", status: "Active" },
                { name: "Home Maintenance Camp", partners: "Rajesh, Suresh", platform: "Handyman", type: "Event", start: "15 Mar", end: "20 Mar", status: "Active" },
                { name: "Festival Pooja Special", partners: "Pandit Gopal + 3 others", platform: "Poojari", type: "Campaign", start: "01 Apr", end: "15 Apr", status: "Upcoming" },
              ].map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.partners}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.start}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.end}</td>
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
