"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FeedbackPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Feedback Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Feedback" },
        ]}
      />

      <Tabs defaultValue="customer">
        <TabsList className="mb-4 grid w-full grid-cols-4 text-[11px]">
          <TabsTrigger value="customer">Customer Feedback</TabsTrigger>
          <TabsTrigger value="subscriber">Subscriber Feedback</TabsTrigger>
          <TabsTrigger value="platform">Platform Feedback</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Feedback List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">From</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Feedback</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "FB001", from: "Rajesh K.", type: "Platform Feedback", feedback: "App is great but...", date: "15 Mar", status: "New" },
                { id: "FB002", from: "Priya S.", type: "Suggestion", feedback: "Add more payment options", date: "14 Mar", status: "Read" },
                { id: "FB003", from: "Subscriber", type: "Support Request", feedback: "Need help with profile", date: "14 Mar", status: "In Progress" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.from}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.feedback}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.date}</td>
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
