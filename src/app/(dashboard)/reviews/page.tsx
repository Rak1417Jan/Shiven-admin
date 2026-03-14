"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";

const mockReviews = [
  { id: "RV001", customer: "Rajesh K.", subscriber: "Dr. Aashish", platform: "Astrology", rating: 5, review: "Excellent...", date: "15 Mar", status: "Published" },
  { id: "RV002", customer: "Priya S.", subscriber: "Rajesh Kumar", platform: "Handyman", rating: 5, review: "Great work...", date: "15 Mar", status: "Published" },
  { id: "RV003", customer: "Amit M.", subscriber: "Pandit Gopal", platform: "Poojari", rating: 3, review: "Good but...", date: "14 Mar", status: "Published" },
  { id: "RV004", customer: "Vikram", subscriber: "Dr. Vastu", platform: "Vastu", rating: 1, review: "Not satisfied", date: "14 Mar", status: "Flagged" },
];

const mockFeedback = [
  { id: "FB001", type: "Customer", message: "Great platform...", status: "Reviewed", date: "15 Mar" },
  { id: "FB002", type: "Subscriber", message: "Payment processing slow", status: "In Progress", date: "15 Mar" },
];

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews & Feedback Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Star Rating, Review, Feedback" },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-5 text-xs">
        {[
          { label: "Total Reviews", value: "12,450" },
          { label: "Avg. Rating", value: "4.7/5" },
          { label: "5-Star Reviews", value: "9,850 (79%)" },
          { label: "Flagged Reviews", value: "45 (0.4%)" },
          { label: "Pending Moderation", value: "28" },
        ].map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-[11px] font-medium text-muted-foreground">{m.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">{m.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="reviews">
        <TabsList className="grid w-full grid-cols-4 text-[11px]">
          <TabsTrigger value="reviews">All Reviews</TabsTrigger>
          <TabsTrigger value="flagged">Flagged Reviews</TabsTrigger>
          <TabsTrigger value="moderation">Pending Moderation</TabsTrigger>
          <TabsTrigger value="feedback">Customer Feedback</TabsTrigger>
        </TabsList>
        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Customer</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Subscriber</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Rating</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Review</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockReviews.map((r) => (
                      <tr key={r.id} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">{r.id}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.customer}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.subscriber}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.platform}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.rating} ★</td>
                        <td className="px-3 py-2 text-muted-foreground max-w-[120px] truncate">{r.review}</td>
                        <td className="px-3 py-2 text-muted-foreground">{r.date}</td>
                        <td className="rounded-r-md px-3 py-2"><StatusBadge status={r.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="feedback" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-1 text-xs">
                  <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Message</th>
                      <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                      <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockFeedback.map((f) => (
                      <tr key={f.id} className="bg-white shadow-sm">
                        <td className="rounded-l-md px-3 py-2 text-muted-foreground">{f.id}</td>
                        <td className="px-3 py-2 text-muted-foreground">{f.type}</td>
                        <td className="px-3 py-2 text-muted-foreground max-w-xs truncate">{f.message}</td>
                        <td className="px-3 py-2 text-muted-foreground">{f.date}</td>
                        <td className="rounded-r-md px-3 py-2"><StatusBadge status={f.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="flagged" />
        <TabsContent value="moderation" />
      </Tabs>
    </div>
  );
}
