"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DropdownManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dropdown Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dropdown Management" },
        ]}
      />

      <p className="text-sm text-muted-foreground">Manage all dropdown options across platforms.</p>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Dropdown Categories</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Dropdown Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Items Count</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Updated</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Service Categories", platform: "All", count: 25, updated: "15 Mar 2024" },
                { name: "Specializations", platform: "Astrology", count: 18, updated: "14 Mar 2024" },
                { name: "Pooja Types", platform: "Poojari", count: 32, updated: "14 Mar 2024" },
                { name: "Vastu Services", platform: "Vastu", count: 15, updated: "13 Mar 2024" },
                { name: "Handyman Services", platform: "Handyman", count: 28, updated: "13 Mar 2024" },
                { name: "Languages", platform: "All", count: 12, updated: "10 Mar 2024" },
                { name: "Locations/Cities", platform: "All", count: 50, updated: "05 Mar 2024" },
                { name: "Subscription Plans", platform: "All", count: 3, updated: "01 Mar 2024" },
              ].map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.count}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.updated}</td>
                  <td className="rounded-r-md px-3 py-2">
                    <div className="flex gap-1">
                      <Button size="xs" variant="outline">Edit Items</Button>
                      <Button size="xs" variant="outline">Add New</Button>
                    </div>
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
