"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Contact Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Contact Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">All Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>All Contacts</option>
              <option>Customers</option>
              <option>Subscribers</option>
              <option>Leads</option>
              <option>Imported</option>
            </select>
            <input
              className="h-8 min-w-[200px] flex-1 rounded-md border border-[#C8D0DC] px-2 text-xs"
              placeholder="Search by name, email, or phone..."
            />
            <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
              Filter
            </button>
            <div className="ml-auto flex gap-2">
              <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
                Upload CSV
              </button>
              <button className="rounded-md border border-[#C8D0DC] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
                Connect Google Contacts
              </button>
              <button className="rounded-md bg-[#2E5FA3] px-3 py-1 text-[11px] font-medium text-white">
                Manual Entry
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Name
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Type
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Phone
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Email
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Last Contact
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "C001",
                    name: "Rajesh K.",
                    type: "Customer",
                    platform: "All",
                    phone: "98765...",
                    email: "rajesh@e...",
                    lastContact: "15 Mar",
                    status: "Active",
                  },
                  {
                    id: "C002",
                    name: "Dr. Aashish",
                    type: "Subscriber",
                    platform: "Astrology",
                    phone: "98764...",
                    email: "aashish@...",
                    lastContact: "15 Mar",
                    status: "Active",
                  },
                  {
                    id: "C003",
                    name: "Priya S.",
                    type: "Lead",
                    platform: "Vastu",
                    phone: "98763...",
                    email: "priya@e...",
                    lastContact: "14 Mar",
                    status: "Warm",
                  },
                  {
                    id: "C004",
                    name: "Amit M.",
                    type: "Customer",
                    platform: "Handyman",
                    phone: "98762...",
                    email: "amit@e...",
                    lastContact: "13 Mar",
                    status: "Active",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.type}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.phone}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.email}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.lastContact}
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

