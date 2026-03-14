"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function UpdatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Updates & Reviews Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Update - Review, Clients List" },
        ]}
      />

      <Tabs defaultValue="updates">
        <TabsList className="mb-4 grid w-full grid-cols-3 text-[11px]">
          <TabsTrigger value="updates">Recent Updates</TabsTrigger>
          <TabsTrigger value="pending">Pending Reviews</TabsTrigger>
          <TabsTrigger value="clients">Clients List Updates</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Recent Updates Log</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Update ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Item</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Updated By</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "UPD001", type: "Profile Update", item: "Dr. Aashish - Services", by: "Self", date: "15 Mar" },
                { id: "UPD002", type: "Content Update", item: "Blog Post #45", by: "Priya (Admin)", date: "15 Mar" },
                { id: "UPD003", type: "Price Change", item: "Rajesh Kumar - Plumbing", by: "Self", date: "14 Mar" },
                { id: "UPD004", type: "Document Upload", item: "Pandit Gopal - Certificate", by: "Self", date: "14 Mar" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.item}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.by}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Clients List Updates</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Subscriber</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Old Clients</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">New Clients</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                { subscriber: "Dr. Aashish", platform: "Astrology", old: 245, new: 250, date: "15 Mar" },
                { subscriber: "Rajesh Kumar", platform: "Handyman", old: 312, new: 320, date: "15 Mar" },
                { subscriber: "Pandit Gopal", platform: "Poojari", old: 187, new: 192, date: "14 Mar" },
              ].map((row) => (
                <tr key={row.subscriber} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.subscriber}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.old}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.new} (+{row.new - row.old})</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
